"use client";

import { usePathname } from "next/navigation";

/**
 * Renders the marketing nav + footer around page content, but hides both on
 * /admin so the content manager gets a clean full-screen surface.
 * (nav/footer are passed in as server components — fine as props to a client component.)
 */
export function ChromeGate({
  nav,
  footer,
  children,
}: {
  nav: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const bare = pathname?.startsWith("/admin");

  if (bare) return <>{children}</>;

  return (
    <>
      {nav}
      <main className="flex-1">{children}</main>
      {footer}
    </>
  );
}
