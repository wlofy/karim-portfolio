import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { caseStudies, type Post } from "./content";
import bundledOverrides from "@/data/posts.json";

/*
 * Storage for admin-managed posts + thumbnails.
 *
 * Production (Vercel): commits changes straight to the GitHub repo via the REST
 *   API — which triggers an auto-redeploy. No database, no blob storage, no cost.
 * Local development: reads/writes the files directly (src/data/posts.json and
 *   public/work/<slug>/posts/).
 *
 * The backend is chosen from env vars: set GITHUB_TOKEN in production, leave it
 * unset locally. Public pages always read the bundled snapshot of posts.json
 * (fast, no network); the admin reads/writes the live repo.
 */

type Store = Record<string, Post[]>;

const GH_TOKEN = process.env.GITHUB_TOKEN;
const GH_REPO = process.env.GITHUB_REPO || "wlofy/karim-portfolio";
const GH_BRANCH = process.env.GITHUB_BRANCH || "main";
const useGitHub = Boolean(GH_TOKEN);

const GH_API = "https://api.github.com";
const DATA_FILE = path.join(process.cwd(), "src", "data", "posts.json");
const DATA_REPO_PATH = "src/data/posts.json";

export function storageMode() {
  return {
    backend: useGitHub ? "GitHub (auto-deploy)" : "local files",
    live: useGitHub,
  };
}

function seedPosts(slug: string): Post[] {
  return caseStudies.find((c) => c.slug === slug)?.posts ?? [];
}

/* ---------------- public read (bundled snapshot, no network) ---------------- */

export async function getEffectivePosts(slug: string): Promise<Post[]> {
  const store = bundledOverrides as Store;
  return store[slug] ?? seedPosts(slug);
}

/* ---------------- admin backend ---------------- */

function ghHeaders() {
  return {
    Authorization: `Bearer ${GH_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

/** Read the live overrides (+ file SHA, needed for GitHub writes). */
async function readOverrides(): Promise<{ store: Store; sha?: string }> {
  if (useGitHub) {
    const res = await fetch(
      `${GH_API}/repos/${GH_REPO}/contents/${DATA_REPO_PATH}?ref=${GH_BRANCH}`,
      { headers: ghHeaders(), cache: "no-store" },
    );
    if (res.status === 404) return { store: {} };
    if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
    const json = (await res.json()) as { content: string; sha: string };
    const text = Buffer.from(json.content, "base64").toString("utf8");
    return { store: (JSON.parse(text || "{}") as Store) || {}, sha: json.sha };
  }
  try {
    return { store: (JSON.parse(await fs.readFile(DATA_FILE, "utf8")) as Store) || {} };
  } catch {
    return { store: {} };
  }
}

/** Every study's effective posts (overrides merged over seeds) for the admin. */
export async function getAllEffectivePosts(): Promise<Store> {
  const { store } = await readOverrides();
  const out: Store = {};
  for (const c of caseStudies) out[c.slug] = store[c.slug] ?? c.posts ?? [];
  return out;
}

/** Persist one study's posts (commits to GitHub in prod, writes file in dev). */
export async function savePostsForSlug(slug: string, posts: Post[]): Promise<void> {
  const { store, sha } = await readOverrides();
  store[slug] = posts;
  const content = JSON.stringify(store, null, 2) + "\n";

  if (useGitHub) {
    const res = await fetch(
      `${GH_API}/repos/${GH_REPO}/contents/${DATA_REPO_PATH}`,
      {
        method: "PUT",
        headers: { ...ghHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `admin: update ${slug} reels/posts`,
          content: Buffer.from(content, "utf8").toString("base64"),
          branch: GH_BRANCH,
          ...(sha ? { sha } : {}),
        }),
      },
    );
    if (!res.ok)
      throw new Error(`GitHub write failed (${res.status}): ${await res.text()}`);
    return;
  }
  await fs.writeFile(DATA_FILE, content, "utf8");
}

/**
 * Persist an uploaded thumbnail. Returns:
 *  - path:    site-relative URL stored as post.image (served after redeploy)
 *  - preview: an immediately-viewable URL for the admin (raw GitHub in prod)
 */
export async function saveImage(
  slug: string,
  filename: string,
  data: Buffer,
): Promise<{ path: string; preview: string }> {
  const repoPath = `public/work/${slug}/posts/${filename}`;
  const sitePath = `/work/${slug}/posts/${filename}`;

  if (useGitHub) {
    const res = await fetch(`${GH_API}/repos/${GH_REPO}/contents/${repoPath}`, {
      method: "PUT",
      headers: { ...ghHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `admin: add thumbnail ${filename}`,
        content: data.toString("base64"),
        branch: GH_BRANCH,
      }),
    });
    if (!res.ok)
      throw new Error(`GitHub upload failed (${res.status}): ${await res.text()}`);
    const preview = `https://raw.githubusercontent.com/${GH_REPO}/${GH_BRANCH}/${repoPath}`;
    return { path: sitePath, preview };
  }

  const dir = path.join(process.cwd(), "public", "work", slug, "posts");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), data);
  return { path: sitePath, preview: sitePath };
}
