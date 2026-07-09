import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { normalizeOverride, type CaseStudyOverride } from "./content";

/*
 * Storage for admin-managed case-study content (challenge, approach, results,
 * reels, thumbnails).
 *
 * Production (Vercel): commits changes to the GitHub repo via the REST API —
 *   which triggers an auto-redeploy. No database, no blob storage, no cost.
 * Local development: reads/writes the files directly.
 *
 * Backend is chosen from env vars: set GITHUB_TOKEN in production, leave it unset
 * locally. Overrides are keyed by case-study slug in src/data/posts.json.
 */

type Store = Record<string, CaseStudyOverride>;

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

function ghHeaders() {
  return {
    Authorization: `Bearer ${GH_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

/** Read the raw overrides file (+ SHA, needed for GitHub writes). */
async function readRaw(): Promise<{ raw: Record<string, unknown>; sha?: string }> {
  if (useGitHub) {
    const res = await fetch(
      `${GH_API}/repos/${GH_REPO}/contents/${DATA_REPO_PATH}?ref=${GH_BRANCH}`,
      { headers: ghHeaders(), cache: "no-store" },
    );
    if (res.status === 404) return { raw: {} };
    if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
    const json = (await res.json()) as { content: string; sha: string };
    const text = Buffer.from(json.content, "base64").toString("utf8");
    return { raw: JSON.parse(text || "{}") || {}, sha: json.sha };
  }
  try {
    return { raw: JSON.parse(await fs.readFile(DATA_FILE, "utf8")) || {} };
  } catch {
    return { raw: {} };
  }
}

/** Live per-slug overrides (normalized to the current object shape). */
export async function readOverrides(): Promise<{ store: Store; sha?: string }> {
  const { raw, sha } = await readRaw();
  const store: Store = {};
  for (const key of Object.keys(raw)) store[key] = normalizeOverride(raw[key]);
  return { store, sha };
}

async function writeStore(store: Store): Promise<void> {
  const content = JSON.stringify(store, null, 2) + "\n";
  if (useGitHub) {
    const { sha } = await readRaw();
    const res = await fetch(
      `${GH_API}/repos/${GH_REPO}/contents/${DATA_REPO_PATH}`,
      {
        method: "PUT",
        headers: { ...ghHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "admin: update case-study content",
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

/** Save one study's override (all editable fields + reels). */
export async function saveOverrideForSlug(
  slug: string,
  override: CaseStudyOverride,
): Promise<void> {
  const { store } = await readOverrides();
  store[slug] = override;
  await writeStore(store);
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
