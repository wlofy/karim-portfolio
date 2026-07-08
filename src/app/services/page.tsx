import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { services, ctas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "A full content engine — strategy through execution. Six ways I help brands turn scattered posting into a system that compounds: strategy, creative, growth, community, analytics, and AI-powered workflows.",
};

const process = [
  {
    label: "Strategy",
    body: "Audience research, platform choices, and a content plan tied to real business goals — not vanity metrics.",
  },
  {
    label: "Create",
    body: "Campaign concepts, short-form video, and creative direction that keep design, video, and messaging aligned.",
  },
  {
    label: "Distribute",
    body: "Consistent publishing, community management, and paid amplification built around specific targets.",
  },
  {
    label: "Measure",
    body: "Analytics, competitor tracking, and reporting that turns performance data into the next move.",
  },
];

export default function ServicesPage() {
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
            <Eyebrow>What I do · Services</Eyebrow>
            <SectionHeading as="h1" className="mt-6 text-5xl sm:text-7xl">
              A full content engine —{" "}
              <span className="text-accent">strategy through execution.</span>
            </SectionHeading>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Six ways I help brands turn scattered posting into a system that
              compounds — from the first audience insight to the reporting that
              proves it worked.
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- Services list ---------- */}
      <section className="py-12 sm:py-16">
        <Container>
          <ul className="border-t border-line">
            {services.map((service, i) => (
              <li key={service.title} className="group border-b border-line">
                <Link
                  href="/contact"
                  className="grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-3 py-8 sm:grid-cols-[auto_1fr_auto] sm:gap-x-10 sm:py-10"
                >
                  <span className="font-mono text-sm text-accent sm:pt-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="display text-2xl leading-tight text-ink transition-colors group-hover:text-accent sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-ink-soft sm:text-lg">
                      {service.blurb}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="col-start-2 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent sm:col-start-3 sm:self-center"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- How I work ---------- */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>How I work</Eyebrow>
            <SectionHeading className="mt-3">
              One loop, run on repeat.
            </SectionHeading>
            <p className="mt-6 text-ink-soft">
              Every engagement moves through the same four stages — each one
              feeding the next, so the system gets sharper over time.
            </p>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li
                key={step.label}
                className="rounded-2xl border border-line bg-paper-2/60 p-6"
              >
                <span className="font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-4 text-xl text-ink">{step.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <CtaBand
        heading={ctas.about.heading}
        buttonLabel={ctas.about.button.label}
        buttonHref={ctas.about.button.href}
      />
    </>
  );
}
