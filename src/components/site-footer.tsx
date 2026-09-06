import Link from "next/link";
import { nav, site, ctas } from "@/lib/content";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-2">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="display text-3xl sm:text-4xl text-ink max-w-md">
              {ctas.footer}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block text-lg text-accent link-underline"
            >
              {site.email}
            </a>
          </div>

          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-soft hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={site.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft hover:text-accent transition-colors"
                >
                  Fiverr
                </a>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft hover:text-accent transition-colors"
                >
                  {site.instagramLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.location}.
          </p>
          <p>{site.availability}</p>
        </div>
      </Container>
    </footer>
  );
}
