import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/container";
import { Eyebrow, SectionHeading, ButtonLink, ArrowLink } from "@/components/ui";
import { StatStrip } from "@/components/stats";
import { CaseStudyCard } from "@/components/case-study-card";
import { ClientStrip } from "@/components/client-strip";
import { ReviewHighlight } from "@/components/review-highlight";
import { Testimonials } from "@/components/testimonials";
import { CtaBand } from "@/components/cta-band";
import {
  hero,
  stats,
  whoIAm,
  services,
  caseStudies,
  ctas,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-soft blur-3xl"
        />
        <Container className="relative">
          <div className="rise">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="display mt-6 text-5xl leading-[0.95] text-ink sm:text-7xl md:text-8xl">
              {hero.headline.map((line, i) => (
                <span key={i} className="block">
                  {i === hero.headline.length - 1 ? (
                    <span className="text-accent">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              {hero.sub}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </ButtonLink>
              <ArrowLink href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Proof strip ---------- */}
      <section className="py-10">
        <Container>
          <StatStrip items={stats} />
        </Container>
      </section>

      {/* ---------- Client strip ---------- */}
      <ClientStrip />

      {/* ---------- Who I am ---------- */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <Eyebrow>{whoIAm.eyebrow}</Eyebrow>
              <div className="relative mt-4 aspect-[4/5] max-w-sm">
                {/* gradient panel sits behind; the cutout head rises above it */}
                <div className="absolute inset-x-0 bottom-0 top-[16%] overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#f0704f,#c2361f_60%,#7c2413)]" />
                <Image
                  src="/karim-cutout.png"
                  alt="Karim Muhammad Zaheer"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 384px"
                  className="object-contain object-bottom drop-shadow-[0_18px_40px_rgba(23,20,15,0.28)]"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-paper/85 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
                  Islamabad → the world
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <p className="display text-2xl leading-snug text-ink sm:text-3xl">
                {whoIAm.body}
              </p>
              <div className="mt-8">
                <ArrowLink href={whoIAm.cta.href}>{whoIAm.cta.label}</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Review highlight (proof teaser → #reviews) ---------- */}
      <ReviewHighlight />

      {/* ---------- Featured work ---------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <SectionHeading className="mt-3">
                Content that books tours,
                <br className="hidden sm:block" /> fills classrooms & wins
                clients.
              </SectionHeading>
            </div>
            <div className="hidden shrink-0 sm:block">
              <ArrowLink href="/work">All work</ArrowLink>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Testimonials (social proof, right after the work) ---------- */}
      <Testimonials />

      {/* ---------- Services snapshot ---------- */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <Eyebrow>What I do</Eyebrow>
              <SectionHeading className="mt-3">
                A full content engine — strategy through execution.
              </SectionHeading>
              <p className="mt-6 max-w-md text-ink-soft">
                Six ways I help brands turn scattered posting into a system that
                compounds.
              </p>
              <div className="mt-8">
                <ButtonLink href="/services" variant="secondary">
                  See all services
                </ButtonLink>
              </div>
            </div>
            <ul className="divide-y divide-line border-t border-line">
              {services.map((service, i) => (
                <li key={service.title} className="group py-5">
                  <Link
                    href="/services"
                    className="flex items-baseline gap-4"
                  >
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="text-lg font-medium text-ink group-hover:text-accent transition-colors">
                        {service.title}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <CtaBand
        heading={ctas.work.heading + " " + ctas.work.sub}
        buttonLabel={ctas.work.button.label}
        buttonHref={ctas.work.button.href}
      />
    </>
  );
}
