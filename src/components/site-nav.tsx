"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { clsx } from "@/lib/clsx";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="display text-xl tracking-tight text-ink hover:text-accent transition-colors"
        >
          Karim<span className="text-accent">.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "text-sm font-medium transition-colors",
                  active ? "text-accent" : "text-ink-soft hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper transition-all hover:bg-accent hover:-translate-y-0.5"
          >
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-inset ring-ink/15"
        >
          <span className="sr-only">Menu</span>
          <div className="relative h-4 w-5">
            <span
              className={clsx(
                "absolute left-0 top-0 h-0.5 w-5 bg-ink transition-all",
                open && "top-1.5 rotate-45",
              )}
            />
            <span
              className={clsx(
                "absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-all",
                open && "opacity-0",
              )}
            />
            <span
              className={clsx(
                "absolute left-0 top-3 h-0.5 w-5 bg-ink transition-all",
                open && "top-1.5 -rotate-45",
              )}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={clsx(
          "md:hidden overflow-hidden border-t border-line bg-paper transition-[max-height] duration-300",
          open ? "max-h-96" : "max-h-0 border-t-transparent",
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-lg font-medium text-ink"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full bg-ink px-5 py-3 text-center text-sm font-medium text-paper"
          >
            Download resume
          </a>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 rounded-full px-5 py-3 text-center text-sm font-medium text-ink ring-1 ring-inset ring-ink/20"
          >
            Email me
          </a>
        </div>
      </div>
    </header>
  );
}
