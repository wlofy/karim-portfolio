import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { caseStudies, type Post } from "./content";

/*
 * Storage abstraction for admin-managed posts + thumbnails.
 *
 * Production (Vercel):   posts → Upstash Redis (KV), images → Vercel Blob.
 * Local development:     posts → src/data/posts.json, images → public/work/...
 *
 * The backend is chosen automatically from which env vars are present, so
 * local dev needs no cloud setup and production needs no code change.
 */

type Store = Record<string, Post[]>;

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const hasKV = Boolean(KV_URL && KV_TOKEN);
const hasBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const KV_KEY = "posts";
const DATA_FILE = path.join(process.cwd(), "src", "data", "posts.json");

/** Where each backend currently lives — surfaced in the admin UI. */
export function storageMode() {
  return {
    posts: hasKV ? "Vercel KV" : "local file",
    images: hasBlob ? "Vercel Blob" : "local folder",
    live: hasKV && hasBlob,
  };
}

async function kv() {
  const { Redis } = await import("@upstash/redis");
  return new Redis({ url: KV_URL as string, token: KV_TOKEN as string });
}

/* ---------------- posts data ---------------- */

async function readStore(): Promise<Store> {
  if (hasKV) {
    const data = (await (await kv()).get<Store>(KV_KEY)) ?? {};
    return data;
  }
  try {
    return (JSON.parse(await fs.readFile(DATA_FILE, "utf8")) as Store) || {};
  } catch {
    return {};
  }
}

async function writeStore(store: Store): Promise<void> {
  if (hasKV) {
    await (await kv()).set(KV_KEY, store);
    return;
  }
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2) + "\n", "utf8");
}

/** Override posts for a slug if the admin has edited them, else the seed. */
export async function getEffectivePosts(slug: string): Promise<Post[]> {
  const store = await readStore();
  if (store[slug]) return store[slug];
  const seed = caseStudies.find((c) => c.slug === slug);
  return seed?.posts ?? [];
}

/** Every study's effective posts (for the admin list view). */
export async function getAllEffectivePosts(): Promise<Store> {
  const store = await readStore();
  const out: Store = {};
  for (const c of caseStudies) out[c.slug] = store[c.slug] ?? c.posts ?? [];
  return out;
}

export async function savePostsForSlug(
  slug: string,
  posts: Post[],
): Promise<void> {
  const store = await readStore();
  store[slug] = posts;
  await writeStore(store);
}

/* ---------------- images ---------------- */

/** Persist an uploaded thumbnail; returns the public URL/path used as post.image. */
export async function saveImage(
  slug: string,
  filename: string,
  data: Buffer,
  contentType: string,
): Promise<string> {
  if (hasBlob) {
    const { put } = await import("@vercel/blob");
    const res = await put(`work/${slug}/posts/${filename}`, data, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType,
    });
    return res.url;
  }
  const dir = path.join(process.cwd(), "public", "work", slug, "posts");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), data);
  return `/work/${slug}/posts/${filename}`;
}
