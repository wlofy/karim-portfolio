import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { services, ctas } from "@/lib/content";

export const metadata: Metadata = {
  title: "How I work — core competencies",
  description:
    "Core competencies of a content operations and creative project leader: workflow management and SOPs, cross-functional team leadership, resource scheduling and roadmaps, creative direction, CRM pipeline management, performance reporting, and AI-augmented workflow design.",
};

const process = [
  {
    label: "Strategy",
    body: "Audience research and platform choices tied to real business goals — then written down as a documented plan the team can actually run.",
  },
  {
    label: "Create",
    body: "Briefs, resource assignment, and creative direction — with standardized handoffs between design and marketing so nothing waits on a chase-up.",
  },
  {
    label: "Distribute",
    body: "Production calendars, publishing cadence, and community management — run off a pipeline, not a to-do list.",
  },
  {
    label: "Measure",
    body: "Reporting frameworks and competitor tracking that turn performance data into the next roadmap — and back into the SOP.",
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
            <Eyebrow>How I work · Core competencies</Eyebrow>
            <SectionHeading as="h1" className="mt-6 text-5xl sm:text-7xl">
              The systems behind{" "}
              <span className="text-accent">creative work that ships.</span>
            </SectionHeading>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Seven areas I lead — from the SOPs and resourcing behind a content
              calendar to the reporting that proves it worked.
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- Services list ---------- */}
      <section className="py-12 sm:py-16">
        <Container>
          <ul className="border-t border-line">
            {services.map((service, i) => (
              <li key={service.title} className="border-b border-line">
                <div className="grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-3 py-8 sm:gap-x-10 sm:py-10">
                  <span className="font-mono text-sm text-accent sm:pt-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="display text-2xl leading-tight text-ink sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-ink-soft sm:text-lg">
                      {service.blurb}
                    </p>
                  </div>
                </div>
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
        buttonExternal={ctas.about.button.external}
      />
    </>
  );
}
