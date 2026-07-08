import Link from "next/link";
import type { CaseStudy } from "@/lib/content";
import { clsx } from "@/lib/clsx";

/**
 * Featured case-study card (home grid + work index).
 * Uses a gradient placeholder for the cover until Karim drops in a real image
 * at /public/work/<slug>/cover.jpg.
 */
export function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  // Short, decorative cover label: drop the leading @ and any TLD.
  const coverLabel = study.handle
    .replace(/^@/, "")
    .replace(/\.(com|pk|org|net|co|io)$/i, "");
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_rgba(23,20,15,0.4)]"
    >
      {/* Cover */}
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
        <div
          className={clsx(
            "absolute inset-0 transition-transform duration-700 group-hover:scale-105",
            coverGradient(index),
          )}
        />
        {study.logo ? (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.logo}
              alt={`${study.name} logo`}
              className="max-h-24 max-w-[68%] rounded-2xl bg-white/95 object-contain p-3 shadow-[0_10px_30px_-10px_rgba(23,20,15,0.5)] sm:max-h-28"
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <span className="display break-words text-center text-3xl leading-tight text-paper/90 mix-blend-overlay sm:text-4xl">
              {coverLabel}
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
          {study.industry}
        </span>
        {study.draft ? (
          <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-paper">
            In progress
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{study.handle}</p>
        <h3 className="display mt-2 text-2xl text-ink">{study.name}</h3>
        {study.group ? (
          <p className="mt-1 text-xs font-medium text-accent">
            {study.group.name}
          </p>
        ) : null}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {study.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink group-hover:text-accent transition-colors">
          View case study
          <span
            aria-hidden
            className="text-accent transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

function coverGradient(index: number) {
  const gradients = [
    "bg-[radial-gradient(120%_120%_at_20%_10%,#f0704f_0%,#e5452b_45%,#7c2413_100%)]",
    "bg-[radial-gradient(120%_120%_at_80%_0%,#4a6b7c_0%,#2b4a5e_45%,#16232e_100%)]",
    "bg-[radial-gradient(120%_120%_at_50%_0%,#c99a3f_0%,#a8742a_45%,#5e3f14_100%)]",
  ];
  return gradients[index % gradients.length];
}
