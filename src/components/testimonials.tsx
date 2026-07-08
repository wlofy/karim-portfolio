import { Container } from "./container";
import { Eyebrow, SectionHeading, ArrowLink } from "./ui";
import { testimonials, testimonialsMeta } from "@/lib/content";

function Stars({ n, className = "" }: { n: number; className?: string }) {
  return (
    <div
      className={`flex gap-0.5 text-accent ${className}`}
      aria-label={`${n} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden className={i < n ? "" : "text-line"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <Container>
        {/* Header + trust anchor */}
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div className="max-w-xl">
            <Eyebrow>{testimonialsMeta.eyebrow}</Eyebrow>
            <SectionHeading className="mt-3">
              {testimonialsMeta.heading}
            </SectionHeading>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              {testimonialsMeta.summary}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-line bg-paper-2/60 p-5 md:justify-self-end">
            <span className="display text-5xl text-ink">5.0</span>
            <span>
              <Stars n={5} className="text-lg" />
              <span className="mt-1 block text-sm text-muted">
                {testimonialsMeta.ratingSub}
              </span>
            </span>
          </div>
        </div>

        {/* Review cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.handle}
              className="flex flex-col rounded-3xl border border-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_rgba(23,20,15,0.35)]"
            >
              <div className="flex items-center justify-between gap-3">
                <Stars n={t.rating} className="text-lg" />
                {t.repeat ? (
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-dark">
                    ↺ Repeat client
                  </span>
                ) : null}
              </div>

              <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4 text-sm">
                <span className="font-medium text-ink">{t.handle}</span>
                <span className="text-muted">
                  {t.flag} {t.country}
                </span>
                <span className="ml-auto text-muted">
                  Fiverr · {t.when}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8">
          <ArrowLink href={testimonialsMeta.fiverrCta.href} external>
            {testimonialsMeta.fiverrCta.label}
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}
