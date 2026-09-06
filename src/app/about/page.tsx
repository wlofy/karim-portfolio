import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { StatStrip } from "@/components/stats";
import { CtaBand } from "@/components/cta-band";
import {
  about,
  stats,
  experience,
  credentials,
  workflow,
  ctas,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About — background & experience",
  description:
    "Background and experience of a content operations and creative project leader: five years building the SOPs, resource scheduling, and delivery pipelines behind cross-functional creative teams serving 300+ clients.",
};

export default function AboutPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-soft blur-3xl"
        />
        <Container className="relative">
          <div className="rise grid gap-12 md:grid-cols-[1.3fr_0.7fr] md:items-center md:gap-16">
            <div>
              <Eyebrow>{about.eyebrow}</Eyebrow>
              <SectionHeading as="h1" className="mt-6 text-4xl sm:text-5xl">
                {about.lede}
              </SectionHeading>
            </div>
            <div>
              <div className="relative aspect-[4/5]">
                <div className="absolute inset-x-0 bottom-0 top-[16%] overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#f0704f,#c2361f_60%,#7c2413)]" />
                <Image
                  src="/karim-cutout.png"
                  alt="Karim Muhammad Zaheer"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 340px"
                  className="object-contain object-bottom drop-shadow-[0_18px_40px_rgba(23,20,15,0.28)]"
                />
              </div>
              <p className="mt-3 text-xs text-muted">
                Islamabad, Pakistan — working across three continents.
              </p>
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

      {/* ---------- Narrative ---------- */}
      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
            {about.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <p className="display mt-12 text-2xl leading-snug text-ink sm:text-3xl">
            {about.closer}
          </p>
        </Container>
      </section>

      {/* ---------- The workflow I built ---------- */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>{workflow.eyebrow}</Eyebrow>
            <SectionHeading className="mt-3">{workflow.heading}</SectionHeading>
            <p className="mt-6 text-ink-soft">{workflow.intro}</p>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.steps.map((step, i) => (
              <li
                key={step.label}
                className="relative rounded-2xl border border-line bg-paper-2/60 p-6"
              >
                <span className="font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-4 text-xl text-ink">{step.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
                {i < workflow.steps.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-accent lg:block"
                  >
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Experience timeline ---------- */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Experience</Eyebrow>
            <SectionHeading className="mt-3">
              Five years, five roles, one throughline.
            </SectionHeading>
          </div>

          <ol className="mt-12 border-t border-line">
            {experience.map((job) => (
              <li
                key={`${job.org}-${job.period}`}
                className="grid gap-4 border-b border-line py-8 md:grid-cols-[0.5fr_1.5fr] md:gap-10 sm:py-10"
              >
                <div>
                  <p className="font-mono text-sm uppercase tracking-wide text-muted">
                    {job.period}
                  </p>
                </div>
                <div>
                  <h3 className="display text-2xl text-ink sm:text-3xl">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm text-accent">
                    {job.org}
                    <span className="text-muted"> · {job.place}</span>
                  </p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((point, j) => (
                      <li
                        key={j}
                        className="relative pl-5 text-ink-soft before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Credentials ---------- */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Credentials</Eyebrow>
            <SectionHeading className="mt-3">
              The background behind the strategy.
            </SectionHeading>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {/* Education */}
            <div>
              <p className="eyebrow text-ink">Education</p>
              <ul className="mt-4 space-y-4 border-t border-line pt-4">
                {credentials.education.map((edu) => (
                  <li key={edu.degree}>
                    <p className="font-medium text-ink">{edu.degree}</p>
                    <p className="mt-1 text-sm text-muted">
                      {edu.org} · {edu.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div>
              <p className="eyebrow text-ink">Certifications</p>
              <ul className="mt-4 space-y-3 border-t border-line pt-4">
                {credentials.certifications.map((cert) => (
                  <li key={cert} className="text-sm text-ink-soft">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div>
              <p className="eyebrow text-ink">Languages</p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                {credentials.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-line bg-paper-2/60 px-3 py-1.5 text-sm text-ink-soft"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <p className="eyebrow text-ink">Tools</p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                {credentials.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-line bg-paper-2/60 px-3 py-1.5 text-sm text-ink-soft"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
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
