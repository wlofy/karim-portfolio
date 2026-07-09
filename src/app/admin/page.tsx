"use client";

import { useCallback, useEffect, useState } from "react";

type Bucket = "Reel" | "Community" | "Conversion";
type Post = {
  url: string;
  bucket: Bucket;
  takeaway: string;
  context: string;
  stat?: string;
  image?: string;
};
type Result = { value: string; label: string };
type Study = {
  slug: string;
  name: string; // read-only identity
  handle: string; // read-only
  summary: string;
  industry: string;
  roleTitle: string;
  duration: string;
  liveUrl: string;
  draft: boolean;
  challenge: string;
  strategy: string[];
  results: Result[];
  posts: Post[];
};

const BUCKETS: Bucket[] = ["Reel", "Community", "Conversion"];
const emptyPost = (): Post => ({
  url: "",
  bucket: "Reel",
  takeaway: "",
  context: "",
});

/** Shrink big images in the browser before upload so they never hit the size limit. */
async function prepareImage(file: File): Promise<File> {
  if (file.type === "image/gif" || file.size < 1_500_000) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 1600;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, "image/jpeg", 0.85),
    );
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", {
      type: "image/jpeg",
    });
  } catch {
    return file;
  }
}

export default function AdminPage() {
  const [status, setStatus] = useState<"loading" | "login" | "ready">("loading");
  const [studies, setStudies] = useState<Study[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [form, setForm] = useState<Study | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState<string>("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const [storage, setStorage] = useState<{
    backend: string;
    live: boolean;
  } | null>(null);
  const [previews, setPreviews] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/posts");
    if (res.status === 401) return setStatus("login");
    if (!res.ok) return setStatus("login");
    const data = await res.json();
    setStudies(data.studies);
    setStorage(data.storage ?? null);
    setStatus("ready");
    setSelected((s) => s || data.studies[0]?.slug || "");
    return data.studies as Study[];
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Load the selected study into the editable form.
  useEffect(() => {
    if (!selected) return;
    const study = studies.find((s) => s.slug === selected);
    if (!study) return;
    setForm(structuredClone(study));
    setSavedSnapshot(JSON.stringify(study));
  }, [selected, studies]);

  const dirty = form ? JSON.stringify(form) !== savedSnapshot : false;

  async function doLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      return setError(d.error || "Login failed.");
    }
    setPassword("");
    setStatus("loading");
    load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setStatus("login");
  }

  /* ---- form mutators ---- */
  const patch = (p: Partial<Study>) => setForm((f) => (f ? { ...f, ...p } : f));

  const setStrategy = (i: number, v: string) =>
    setForm((f) =>
      f ? { ...f, strategy: f.strategy.map((s, idx) => (idx === i ? v : s)) } : f,
    );
  const addStrategy = () =>
    setForm((f) => (f ? { ...f, strategy: [...f.strategy, ""] } : f));
  const removeStrategy = (i: number) =>
    setForm((f) =>
      f ? { ...f, strategy: f.strategy.filter((_, idx) => idx !== i) } : f,
    );

  const setResult = (i: number, p: Partial<Result>) =>
    setForm((f) =>
      f
        ? {
            ...f,
            results: f.results.map((r, idx) =>
              idx === i ? { ...r, ...p } : r,
            ),
          }
        : f,
    );
  const addResult = () =>
    setForm((f) =>
      f ? { ...f, results: [...f.results, { value: "", label: "" }] } : f,
    );
  const removeResult = (i: number) =>
    setForm((f) =>
      f ? { ...f, results: f.results.filter((_, idx) => idx !== i) } : f,
    );

  const patchPost = (i: number, p: Partial<Post>) =>
    setForm((f) =>
      f
        ? { ...f, posts: f.posts.map((x, idx) => (idx === i ? { ...x, ...p } : x)) }
        : f,
    );
  const addPost = () =>
    setForm((f) => (f ? { ...f, posts: [...f.posts, emptyPost()] } : f));
  const removePost = (i: number) =>
    setForm((f) =>
      f ? { ...f, posts: f.posts.filter((_, idx) => idx !== i) } : f,
    );
  const movePost = (i: number, dir: -1 | 1) =>
    setForm((f) => {
      if (!f) return f;
      const j = i + dir;
      if (j < 0 || j >= f.posts.length) return f;
      const posts = [...f.posts];
      [posts[i], posts[j]] = [posts[j], posts[i]];
      return { ...f, posts };
    });

  async function uploadImage(i: number, file: File) {
    setBusy(true);
    setError("");
    const prepared = await prepareImage(file);
    if (prepared.size > 4_000_000) {
      setBusy(false);
      return setError("That image is very large. Please use one under about 4 MB.");
    }
    const fd = new FormData();
    fd.append("slug", selected);
    fd.append("file", prepared);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setBusy(false);
    const d = await res.json().catch(() => ({}));
    if (!res.ok) return setError(d.error || "Upload failed.");
    patchPost(i, { image: d.path });
    if (d.preview) setPreviews((p) => ({ ...p, [d.path]: d.preview }));
    flash("Image uploaded — Save to publish");
  }

  async function save() {
    if (!form) return;
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, slug: selected }),
    });
    setBusy(false);
    const d = await res.json().catch(() => ({}));
    if (!res.ok) return setError(d.error || "Save failed.");
    setSavedSnapshot(JSON.stringify(form));
    setStudies((prev) =>
      prev.map((s) => (s.slug === selected ? { ...form } : s)),
    );
    flash(
      storage?.live
        ? "Saved — live in ~1–2 min (redeploying)"
        : "Saved — reload the site to see it",
    );
  }

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  }

  /* ---------- Screens ---------- */

  if (status === "loading") return <Centered>Loading…</Centered>;

  if (status === "login") {
    return (
      <Centered>
        <form
          onSubmit={doLogin}
          className="w-full max-w-sm rounded-3xl border border-line bg-paper p-8 shadow-sm"
        >
          <p className="eyebrow">Content manager</p>
          <h1 className="display mt-2 text-3xl text-ink">Admin sign in</h1>
          <label className="mt-6 block text-sm font-medium text-ink-soft">
            Password
            <input
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
              placeholder="••••••••"
            />
          </label>
          {error ? <p className="mt-3 text-sm text-accent">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full rounded-full bg-ink py-3 text-sm font-medium text-paper transition-colors hover:bg-accent disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </Centered>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper/90 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="display text-xl text-ink">
            Karim<span className="text-accent">.</span>
          </span>
          <span className="hidden text-sm text-muted sm:inline">
            Content manager
          </span>
          {storage ? (
            <span
              title={`Storage: ${storage.backend}`}
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                storage.live
                  ? "bg-green-100 text-green-800"
                  : "bg-paper-2 text-muted"
              }`}
            >
              {storage.live ? "● Live" : "Local dev"}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-3">
          <a href="/" className="text-sm text-ink-soft hover:text-accent">
            View site ↗
          </a>
          <button
            onClick={logout}
            className="rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-accent hover:text-accent"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-[240px_1fr]">
        {/* Study list */}
        <aside className="md:sticky md:top-24 md:self-start">
          <p className="eyebrow mb-3">Case studies</p>
          <nav className="flex flex-col gap-1">
            {studies.map((s) => (
              <button
                key={s.slug}
                onClick={() => {
                  if (dirty && !confirm("Discard unsaved changes?")) return;
                  setSelected(s.slug);
                }}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                  s.slug === selected
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-paper-2"
                }`}
              >
                <span className="truncate">{s.name}</span>
                <span
                  className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs ${
                    s.slug === selected
                      ? "bg-paper/20 text-paper"
                      : "bg-paper-2 text-muted"
                  }`}
                >
                  {s.posts.length}
                </span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Editor */}
        <main>
          {form ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="display text-3xl text-ink">{form.name}</h1>
                  <p className="mt-1 text-sm text-muted">
                    {form.handle} · {form.posts.length} reel
                    {form.posts.length === 1 ? "" : "s"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {dirty ? (
                    <span className="text-xs font-medium text-accent">
                      Unsaved changes
                    </span>
                  ) : null}
                  <button
                    onClick={save}
                    disabled={busy || !dirty}
                    className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent disabled:opacity-40"
                  >
                    {busy ? "Saving…" : "Save changes"}
                  </button>
                </div>
              </div>

              {error ? (
                <p className="mt-4 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent-dark">
                  {error}
                </p>
              ) : null}

              {/* ---- Details ---- */}
              <section className="mt-6 rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-ink">Details</h2>
                  <label className="flex items-center gap-2 text-xs text-ink-soft">
                    <input
                      type="checkbox"
                      checked={form.draft}
                      onChange={(e) => patch({ draft: e.target.checked })}
                    />
                    Show as “in progress”
                  </label>
                </div>

                <div className="mt-4 space-y-3">
                  <Textarea
                    label="Summary (one line, shown on cards)"
                    value={form.summary}
                    onChange={(v) => patch({ summary: v })}
                    rows={2}
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Field
                      label="Industry"
                      value={form.industry}
                      onChange={(v) => patch({ industry: v })}
                    />
                    <Field
                      label="Role"
                      value={form.roleTitle}
                      onChange={(v) => patch({ roleTitle: v })}
                    />
                    <Field
                      label="Duration"
                      value={form.duration}
                      onChange={(v) => patch({ duration: v })}
                    />
                  </div>
                  <Field
                    label="Live URL (Instagram / website)"
                    value={form.liveUrl}
                    onChange={(v) => patch({ liveUrl: v })}
                    placeholder="https://…"
                  />
                </div>
              </section>

              {/* ---- The challenge ---- */}
              <section className="mt-5 rounded-2xl border border-line bg-paper p-5">
                <h2 className="text-sm font-semibold text-ink">The challenge</h2>
                <div className="mt-3">
                  <Textarea
                    label="2–3 sentences on the starting point"
                    value={form.challenge}
                    onChange={(v) => patch({ challenge: v })}
                    rows={3}
                  />
                </div>
              </section>

              {/* ---- The approach ---- */}
              <section className="mt-5 rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-ink">
                    The approach / strategy
                  </h2>
                  <button
                    onClick={addStrategy}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add point
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {form.strategy.map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="font-mono text-xs text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <input
                        value={s}
                        onChange={(e) => setStrategy(i, e.target.value)}
                        placeholder="A bullet describing what you did…"
                        className="flex-1 rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                      />
                      <button
                        onClick={() => removeStrategy(i)}
                        className="rounded p-1 text-muted hover:text-accent"
                        aria-label="Remove point"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {form.strategy.length === 0 ? (
                    <p className="text-xs text-muted">
                      No points yet — add a few bullets.
                    </p>
                  ) : null}
                </div>
              </section>

              {/* ---- The results ---- */}
              <section className="mt-5 rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-ink">The results</h2>
                  <button
                    onClick={addResult}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add result
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {form.results.map((r, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        value={r.value}
                        onChange={(e) => setResult(i, { value: e.target.value })}
                        placeholder="30+"
                        className="w-24 shrink-0 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium text-ink outline-none focus:border-accent"
                      />
                      <input
                        value={r.label}
                        onChange={(e) => setResult(i, { label: e.target.value })}
                        placeholder="group tours booked"
                        className="flex-1 rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                      />
                      <button
                        onClick={() => removeResult(i)}
                        className="rounded p-1 text-muted hover:text-accent"
                        aria-label="Remove result"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {form.results.length === 0 ? (
                    <p className="text-xs text-muted">
                      No results yet — add a big number + what it measures.
                    </p>
                  ) : null}
                </div>
              </section>

              {/* ---- Reels ---- */}
              <section className="mt-5">
                <h2 className="mb-3 text-sm font-semibold text-ink">
                  Reels &amp; posts
                </h2>
                <div className="space-y-5">
                  {form.posts.map((post, i) => (
                    <PostEditor
                      key={i}
                      post={post}
                      index={i}
                      total={form.posts.length}
                      busy={busy}
                      previewSrc={post.image ? previews[post.image] : undefined}
                      onChange={(p) => patchPost(i, p)}
                      onRemove={() => removePost(i)}
                      onMove={(dir) => movePost(i, dir)}
                      onUpload={(file) => uploadImage(i, file)}
                    />
                  ))}
                </div>
                <button
                  onClick={addPost}
                  className="mt-5 w-full rounded-2xl border border-dashed border-line py-4 text-sm font-medium text-ink-soft transition-colors hover:border-accent hover:text-accent"
                >
                  + Add reel / post
                </button>
              </section>
            </>
          ) : null}
        </main>
      </div>

      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  );
}

function PostEditor({
  post,
  index,
  total,
  busy,
  previewSrc,
  onChange,
  onRemove,
  onMove,
  onUpload,
}: {
  post: Post;
  index: number;
  total: number;
  busy: boolean;
  previewSrc?: string;
  onChange: (patch: Partial<Post>) => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
  onUpload: (file: File) => void;
}) {
  const thumb = previewSrc ?? post.image;
  return (
    <div className="rounded-2xl border border-line bg-paper p-5">
      <div className="flex gap-5">
        {/* Thumbnail */}
        <div className="w-28 shrink-0">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-paper-2">
            {thumb ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted">
                No image
              </div>
            )}
          </div>
          <label className="mt-2 block cursor-pointer rounded-lg border border-line py-1.5 text-center text-xs font-medium text-ink-soft hover:border-accent hover:text-accent">
            {post.image ? "Replace" : "Upload"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={busy}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onUpload(f);
                e.target.value = "";
              }}
            />
          </label>
          {post.image ? (
            <button
              onClick={() => onChange({ image: undefined })}
              className="mt-1 w-full text-center text-xs text-muted hover:text-accent"
            >
              Remove image
            </button>
          ) : null}
        </div>

        {/* Fields */}
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <select
              value={post.bucket}
              onChange={(e) => onChange({ bucket: e.target.value as Bucket })}
              className="rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink outline-none focus:border-accent"
            >
              {BUCKETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <div className="ml-auto flex items-center gap-1 text-muted">
              <button
                onClick={() => onMove(-1)}
                disabled={index === 0}
                className="rounded p-1 hover:text-accent disabled:opacity-30"
                aria-label="Move up"
              >
                ↑
              </button>
              <button
                onClick={() => onMove(1)}
                disabled={index === total - 1}
                className="rounded p-1 hover:text-accent disabled:opacity-30"
                aria-label="Move down"
              >
                ↓
              </button>
              <button
                onClick={onRemove}
                className="rounded p-1 text-muted hover:text-accent"
                aria-label="Delete post"
              >
                ✕
              </button>
            </div>
          </div>

          <Field
            label="Reel / post URL"
            value={post.url}
            onChange={(v) => onChange({ url: v })}
            placeholder="https://www.instagram.com/reel/…"
          />
          <Field
            label="Takeaway (short headline)"
            value={post.takeaway}
            onChange={(v) => onChange({ takeaway: v })}
            placeholder="Scroll-stopping destination reel"
          />
          <Field
            label="Context (one sentence)"
            value={post.context}
            onChange={(v) => onChange({ context: v })}
            placeholder="Short-form video built for the Explore feed."
          />
          <Field
            label="Stat (optional)"
            value={post.stat ?? ""}
            onChange={(v) => onChange({ stat: v })}
            placeholder="19.3K views"
          />
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-xs font-medium text-muted">
      {label}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </label>
  );
}

function Textarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-xs font-medium text-muted">
      {label}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="mt-1 w-full resize-y rounded-lg border border-line bg-paper px-3 py-2 text-sm leading-relaxed text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </label>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6">
      {children}
    </div>
  );
}
