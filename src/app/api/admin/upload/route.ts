import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isDev, isValidSession, SESSION_COOKIE } from "@/lib/admin-auth";
import { caseStudies } from "@/lib/content";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(req: NextRequest) {
  if (!isDev())
    return NextResponse.json(
      { error: "The admin panel is only available in local development." },
      { status: 403 },
    );
  if (!isValidSession(req.cookies.get(SESSION_COOKIE)?.value))
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  const form = await req.formData().catch(() => null);
  if (!form)
    return NextResponse.json({ error: "Expected form data." }, { status: 400 });

  const slug = String(form.get("slug") ?? "");
  const file = form.get("file");

  if (!caseStudies.some((c) => c.slug === slug))
    return NextResponse.json({ error: "Unknown case study." }, { status: 404 });
  if (!(file instanceof File))
    return NextResponse.json({ error: "No file provided." }, { status: 400 });

  const ext = ALLOWED[file.type];
  if (!ext)
    return NextResponse.json(
      { error: "Only JPG, PNG, WebP, or GIF images are allowed." },
      { status: 415 },
    );

  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.byteLength > MAX_BYTES)
    return NextResponse.json(
      { error: "Image is larger than 8 MB." },
      { status: 413 },
    );

  // Safe, unique filename derived from the original name.
  const base = path
    .parse(file.name)
    .name.toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "thumb";
  const filename = `${base}-${Date.now().toString(36)}.${ext}`;

  const dir = path.join(process.cwd(), "public", "work", slug, "posts");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), buf);

  // Public URL used as post.image
  return NextResponse.json({ ok: true, path: `/work/${slug}/posts/${filename}` });
}
