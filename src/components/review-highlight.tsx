import Link from "next/link";
import { Container } from "./container";
import { testimonialsMeta } from "@/lib/content";

/**
 * Compact social-proof teaser surfaced high on the homepage.
 * Shows the 5.0 rating + one strong pull-quote and links down to the
 * full #reviews section.
 */
export function ReviewHighlight() {
  const { featured, ratingSub } = testimonialsMeta;
  return (
    <section className="py-6">
      <Container>
        <Link
          href="#reviews"
          className="group flex flex-col gap-6 rounded-3xl border border-line bg-paper-2/50 p-7 transition-colors hover:border-accent/40 sm:flex-row sm:items-center sm:gap-8 sm:p-8"
        >
          {/* Rating */}
          <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-start sm:gap-1">
            <span className="display text-4xl leading-none text-ink">5.0</span>
            <span>
              <span
                className="text-lg text-accent"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </span>
              <span className="block text-xs text-muted">{ratingSub}</span>
            </span>
          </div>

          <div className="hidden h-14 w-px bg-line sm:block" aria-hidden />

          {/* Pull-quote */}
          <blockquote className="flex-1 text-lg leading-relaxed text-ink-soft">
            “{featured.quote}”
            <span className="mt-2 block text-sm text-muted">
              {featured.handle} · {featured.tag}
            </span>
          </blockquote>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
            Read the reviews
            <span
              aria-hidden
              className="text-accent transition-transform duration-300 group-hover:translate-x-1"
            >
              ↓
            </span>
          </span>
        </Link>
      </Container>
    </section>
  );
}
