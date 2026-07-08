import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import {
  Eyebrow,
  SectionHeading,
  ButtonLink,
  ArrowLink,
} from "@/components/ui";
import { ResultStat } from "@/components/stats";
import { PostTile, MediaSlot } from "@/components/media";
import { CtaBand } from "@/components/cta-band";
import { caseStudies, getCaseStudy, ctas } from "@/lib/content";
import { getEffectivePosts } from "@/lib/store";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return {
    title: `${study.name} — Work`,
    description: study.summary,
  };
}

/** Small mono label + value pair for the meta row. */
function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
        {label}
      </dt>
      <dd className="mt-1.5 text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  // Posts/reels come from the store (admin-managed), falling back to the seed.
  const posts = await getEffectivePosts(slug);

  return (
    <>
      {/* ---------- Header ---------- */}
      <section className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-soft blur-3xl"
        />
        <Container className="relative">
          <div className="rise">
            <ArrowLink href="/work">All work</ArrowLink>

            <div className="mt-8">
              {study.logo ? (
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_12px_36px_-16px_rgba(23,20,15,0.5)] ring-1 ring-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.logo}
                    alt={`${study.name} logo`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ) : null}
              <Eyebrow>{study.handle}</Eyebrow>
              <SectionHeading as="h1" className="mt-4">
                {study.name}
              </SectionHeading>
              {study.group ? (
                <p className="mt-4 text-sm text-muted">
                  Led as part of{" "}
                  <a
                    href={study.group.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink link-underline"
                  >
                    {study.group.name}
                  </a>
                </p>
              ) : null}
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                {study.summary}
              </p>
            </div>

            {/* Meta row */}
            <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
              <dl className="grid grid-cols-2 gap-x-12 gap-y-6 sm:grid-cols-3">
                <MetaItem label="Industry" value={study.industry} />
                <MetaItem label="Role" value={study.roleTitle} />
                <MetaItem label="Duration" value={study.duration} />
              </dl>
              {study.liveUrl ? (
                <ButtonLink
                  href={study.liveUrl}
                  variant="secondary"
                  external
                >
                  {study.liveLabel ?? "View live account"}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- The Challenge ---------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-[0.5fr_1fr] md:gap-16">
            <Eyebrow className="md:pt-2">The challenge</Eyebrow>
            <p className="max-w-2xl text-xl leading-relaxed text-ink-soft sm:text-2xl">
              {study.challenge}
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- The Strategy ---------- */}
      <section className="py-16 sm:py-20 bg-paper-2">
        <Container>
          <div className="grid gap-8 md:grid-cols-[0.5fr_1fr] md:gap-16">
            <div className="md:pt-2">
              <Eyebrow>The strategy</Eyebrow>
              <SectionHeading className="mt-3">
                How we approached it.
              </SectionHeading>
            </div>
            <ul className="divide-y divide-line border-t border-line">
              {study.strategy.map((item, i) => (
                <li key={i} className="flex items-baseline gap-4 py-5">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-lg leading-snug text-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------- The Execution ---------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow>The execution</Eyebrow>
              <SectionHeading className="mt-3">
                The work, post by post.
              </SectionHeading>
            </div>
          </div>

          {study.draft ? (
            <div className="mt-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-2 px-4 py-2 text-sm font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Case study in progress — media and results coming soon.
              </p>
            </div>
          ) : null}

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.length > 0
              ? posts.map((post, i) => (
                  <PostTile key={`${post.url}-${i}`} post={post} index={i} />
                ))
              : Array.from({ length: 6 }).map((_, i) => (
                  <MediaSlot key={i} index={i} label="Add post" ratio="aspect-square" />
                ))}
          </div>
        </Container>
      </section>

      {/* ---------- The Results ---------- */}
      <section className="py-16 sm:py-20 bg-paper-2">
        <Container>
          <div className="grid gap-8 md:grid-cols-[0.5fr_1fr] md:gap-16">
            <div className="md:pt-2">
              <Eyebrow>The results</Eyebrow>
              <SectionHeading className="mt-3">
                What it added up to.
              </SectionHeading>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {study.results.map((r, i) => (
                <ResultStat
                  key={i}
                  value={r.value}
                  label={r.label}
                  muted={r.value === "TODO"}
                />
              ))}
            </div>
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
