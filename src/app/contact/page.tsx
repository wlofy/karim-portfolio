import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Eyebrow, SectionHeading, Rule, ButtonLink } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Karim Muhammad Zaheer — content operations and creative project leader, open to full-time remote roles across the US (EST/PST) and Europe.",
};

const socials = [
  { label: "Fiverr", href: site.links.fiverr },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: site.instagramLabel, href: site.links.instagram },
] as const;

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent-soft blur-3xl"
      />
      <Container className="relative">
        {/* ---------- Hero ---------- */}
        <div className="rise max-w-3xl">
          <Eyebrow>Contact · Let&apos;s talk</Eyebrow>
          <SectionHeading as="h1" className="mt-6">
            Let&apos;s grow something worth measuring.
          </SectionHeading>
          <p className="mt-8 text-lg leading-relaxed text-ink-soft sm:text-xl">
            Based in {site.location} — open to full-time remote roles across the
            US (EST/PST) and Europe, after five years working with teams and
            clients in both. Tell me about the role and I&apos;ll get back to
            you.
          </p>
          <div className="mt-8">
            <ButtonLink href={site.resume} external>
              Download my resume
            </ButtonLink>
          </div>
        </div>

        {/* ---------- Two-column ---------- */}
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {/* LEFT — details */}
          <div>
            <Eyebrow>Reach me directly</Eyebrow>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-4 block break-words text-2xl text-ink sm:text-3xl"
            >
              {site.email}
            </a>

            <Rule className="my-8" />

            <dl className="grid gap-6">
              <div>
                <dt className="eyebrow">Phone</dt>
                <dd className="mt-2">
                  <a
                    href={`tel:${site.phone.replace(/\s+/g, "")}`}
                    className="text-ink-soft transition-colors hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Location</dt>
                <dd className="mt-2 text-ink-soft">{site.location}</dd>
              </div>
              <div>
                <dt className="eyebrow">Availability</dt>
                <dd className="mt-2 text-ink-soft">{site.availability}</dd>
              </div>
            </dl>

            <Rule className="my-8" />

            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                    >
                      <span className="link-underline">{social.label}</span>
                      <span
                        aria-hidden
                        className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT — form */}
          <div>
            <ContactForm />
          </div>
        </div>

        <p className="mt-12 max-w-2xl text-sm text-muted">
          Every message reaches me personally — no forms lost in a queue.
          Expect a thoughtful reply, not an autoresponder.
        </p>
      </Container>
    </section>
  );
}
