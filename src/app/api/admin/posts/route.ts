import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isValidSession, SESSION_COOKIE } from "@/lib/admin-auth";
import {
  caseStudies,
  type CaseStudyOverride,
  type Post,
  type PostBucket,
} from "@/lib/content";
import { readOverrides, saveOverrideForSlug, storageMode } from "@/lib/store";

const BUCKETS: PostBucket[] = ["Reel", "Community", "Conversion"];

function requireAuth(req: NextRequest) {
  if (!isValidSession(req.cookies.get(SESSION_COOKIE)?.value))
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  return null;
}

/** Every case study with its current (effective) editable content. */
export async function GET(req: NextRequest) {
  const blocked = requireAuth(req);
  if (blocked) return blocked;

  const { store } = await readOverrides();
  const studies = caseStudies.map((c) => {
    const eff = { ...c, ...(store[c.slug] ?? {}) };
    return {
      slug: eff.slug,
      name: eff.name, // read-only identity
      handle: eff.handle, // read-only
      summary: eff.summary,
      industry: eff.industry,
      roleTitle: eff.roleTitle,
      duration: eff.duration,
      liveUrl: eff.liveUrl ?? "",
      draft: eff.draft ?? false,
      challenge: eff.challenge,
      strategy: eff.strategy ?? [],
      results: eff.results ?? [],
      posts: eff.posts ?? [],
    };
  });
  return NextResponse.json({ studies, storage: storageMode() });
}

function sanitizePosts(input: unknown): Post[] {
  if (!Array.isArray(input)) throw new Error("reels/posts must be a list");
  return input.map((raw, i) => {
    const p = raw as Record<string, unknown>;
    const url = String(p.url ?? "").trim();
    const takeaway = String(p.takeaway ?? "").trim();
    const context = String(p.context ?? "").trim();
    const bucket = BUCKETS.includes(p.bucket as PostBucket)
      ? (p.bucket as PostBucket)
      : "Reel";
    if (!url) throw new Error(`Reel ${i + 1} is missing a URL`);
    const post: Post = { url, bucket, takeaway, context };
    const stat = String(p.stat ?? "").trim();
    const image = String(p.image ?? "").trim();
    if (stat) post.stat = stat;
    if (image) post.image = image;
    return post;
  });
}

function sanitizeOverride(body: Record<string, unknown>): CaseStudyOverride {
  const str = (v: unknown) => String(v ?? "").trim();
  const strategy = Array.isArray(body.strategy)
    ? body.strategy.map((s) => str(s)).filter(Boolean)
    : [];
  const results = Array.isArray(body.results)
    ? body.results
        .map((r) => {
          const o = r as Record<string, unknown>;
          return { value: str(o.value), label: str(o.label) };
        })
        .filter((r) => r.value || r.label)
    : [];
  return {
    summary: str(body.summary),
    industry: str(body.industry),
    roleTitle: str(body.roleTitle),
    duration: str(body.duration),
    liveUrl: str(body.liveUrl),
    draft: Boolean(body.draft),
    challenge: str(body.challenge),
    strategy,
    results,
    posts: sanitizePosts(body.posts ?? []),
  };
}

/** Replace one study's content, persist, and refresh the live pages. */
export async function PUT(req: NextRequest) {
  const blocked = requireAuth(req);
  if (blocked) return blocked;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const slug = String(body.slug ?? "");
  if (!caseStudies.some((c) => c.slug === slug))
    return NextResponse.json({ error: "Unknown case study." }, { status: 404 });

  let override: CaseStudyOverride;
  try {
    override = sanitizeOverride(body);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Invalid content." },
      { status: 400 },
    );
  }

  await saveOverrideForSlug(slug, override);

  revalidatePath(`/work/${slug}`);
  revalidatePath("/work");
  revalidatePath("/");

  return NextResponse.json({ ok: true, slug });
}
