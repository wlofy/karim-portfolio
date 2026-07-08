import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isDev, isValidSession, SESSION_COOKIE } from "@/lib/admin-auth";
import { caseStudies, type Post, type PostBucket } from "@/lib/content";

const DATA_FILE = path.join(process.cwd(), "src", "data", "posts.json");
const BUCKETS: PostBucket[] = ["Reel", "Community", "Conversion"];

function guard(req: NextRequest) {
  if (!isDev())
    return NextResponse.json(
      { error: "The admin panel is only available in local development." },
      { status: 403 },
    );
  if (!isValidSession(req.cookies.get(SESSION_COOKIE)?.value))
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  return null;
}

/** List every case study with its current (effective) posts. */
export async function GET(req: NextRequest) {
  const blocked = guard(req);
  if (blocked) return blocked;

  const studies = caseStudies.map((c) => ({
    slug: c.slug,
    name: c.name,
    handle: c.handle,
    industry: c.industry,
    draft: c.draft ?? false,
    posts: c.posts ?? [],
  }));
  return NextResponse.json({ studies });
}

function sanitizePosts(input: unknown): Post[] {
  if (!Array.isArray(input)) throw new Error("posts must be an array");
  return input.map((raw, i) => {
    const p = raw as Record<string, unknown>;
    const url = String(p.url ?? "").trim();
    const takeaway = String(p.takeaway ?? "").trim();
    const context = String(p.context ?? "").trim();
    const bucket = BUCKETS.includes(p.bucket as PostBucket)
      ? (p.bucket as PostBucket)
      : "Reel";
    if (!url) throw new Error(`Post ${i + 1} is missing a URL`);
    const post: Post = { url, bucket, takeaway, context };
    const stat = String(p.stat ?? "").trim();
    const image = String(p.image ?? "").trim();
    if (stat) post.stat = stat;
    if (image) post.image = image;
    return post;
  });
}

/** Replace one study's posts and persist to src/data/posts.json. */
export async function PUT(req: NextRequest) {
  const blocked = guard(req);
  if (blocked) return blocked;

  let body: { slug?: string; posts?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const slug = String(body.slug ?? "");
  if (!caseStudies.some((c) => c.slug === slug))
    return NextResponse.json({ error: "Unknown case study." }, { status: 404 });

  let posts: Post[];
  try {
    posts = sanitizePosts(body.posts);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Invalid posts." },
      { status: 400 },
    );
  }

  let store: Record<string, Post[]> = {};
  try {
    store = JSON.parse(await fs.readFile(DATA_FILE, "utf8")) || {};
  } catch {
    store = {};
  }
  store[slug] = posts;
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2) + "\n", "utf8");

  return NextResponse.json({ ok: true, slug, count: posts.length });
}
