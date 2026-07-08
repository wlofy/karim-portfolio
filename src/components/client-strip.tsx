import Link from "next/link";
import { Container } from "./container";
import { clients, beyondFutureGroup as bfg } from "@/lib/content";

/**
 * Beyond Future Group credit band — frames the three group brands
 * (which each have their own case study) and links out to the group.
 */
export function ClientStrip() {
  return (
    <section className="border-y border-line bg-paper-2/60 py-8">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-sm">
            <p className="eyebrow">{bfg.eyebrow}</p>
            <p className="mt-2 text-ink-soft">
              {bfg.role} at{" "}
              <a
                href={bfg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink link-underline"
              >
                {bfg.name}
              </a>{" "}
              — {bfg.blurb}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {clients.map((c) => (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-accent/40"
                title={`${c.name} — ${c.note}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.logo}
                  alt={`${c.name} logo`}
                  className="h-10 w-10 rounded-lg object-contain"
                />
                <span className="pr-1">
                  <span className="block text-sm font-medium text-ink transition-colors group-hover:text-accent">
                    {c.name}
                  </span>
                  <span className="block text-xs text-muted">{c.note}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
