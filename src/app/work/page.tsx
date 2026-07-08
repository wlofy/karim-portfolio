import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Eyebrow, SectionHeading, ArrowLink } from "@/components/ui";
import { CaseStudyCard } from "@/components/case-study-card";
import { CtaBand } from "@/components/cta-band";
import { caseStudies, ctas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "The proof, not the pitch. Case studies where content became booked tours, filled classrooms, and won clients across four international markets.",
};

export default function WorkPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-soft blur-3xl"
        />
        <Container className="relative">
          <div className="rise max-w-3xl">
            <Eyebrow>The proof</Eyebrow>
            <SectionHeading as="h1" className="mt-6 text-5xl sm:text-7xl">
              Content that books tours,
              <br className="hidden sm:block" /> fills classrooms &amp;{" "}
              <span className="text-accent">wins clients.</span>
            </SectionHeading>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Every brand below started with scattered posting and a goal that
              content alone couldn&apos;t reach. Here&apos;s how strategy,
              consistency, and data turned attention into measurable business.
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- Case study grid ---------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i} />
            ))}
          </div>

          <p className="mt-12 max-w-xl text-sm leading-relaxed text-muted">
            Want the post-by-post breakdown? The{" "}
            <ArrowLink href="/work/gypsy-tours">Gypsy Traces &amp; Tours</ArrowLink>{" "}
            case study opens up individual reels, community posts, and
            conversion campaigns — each annotated with the thinking behind it.
          </p>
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
