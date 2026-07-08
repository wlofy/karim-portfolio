import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isValidSession, SESSION_COOKIE } from "@/lib/admin-auth";
import { caseStudies, type Post, type PostBucket } from "@/lib/content";
import {
  getAllEffectivePosts,
  savePostsForSlug,
  storageMode,
} from "@/lib/store";

const BUCKETS: PostBucket[] = ["Reel", "Community", "Conversion"];

function requireAuth(req: NextRequest) {
  if (!isValidSession(req.cookies.get(SESSION_COOKIE)?.value))
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  return null;
}

/** List every case study with its current (effective) posts. */
export async function GET(req: NextRequest) {
  const blocked = requireAuth(req);
  if (blocked) return blocked;

  const all = await getAllEffectivePosts();
  const studies = caseStudies.map((c) => ({
    slug: c.slug,
    name: c.name,
    handle: c.handle,
    industry: c.industry,
    draft: c.draft ?? false,
    posts: all[c.slug] ?? [],
  }));
  return NextResponse.json({ studies, storage: storageMode() });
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

/** Replace one study's posts, persist, and refresh the live page. */
export async function PUT(req: NextRequest) {
  const blocked = requireAuth(req);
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

  await savePostsForSlug(slug, posts);

  // Make the change show up on the live site right away.
  revalidatePath(`/work/${slug}`);
  revalidatePath("/work");
  revalidatePath("/");

  return NextResponse.json({ ok: true, slug, count: posts.length });
}
