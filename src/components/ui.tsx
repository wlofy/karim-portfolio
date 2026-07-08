import Link from "next/link";
import { clsx } from "@/lib/clsx";

/** Small mono uppercase kicker used above headings. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={clsx("eyebrow", className)}>{children}</p>;
}

/** Editorial section heading, display serif. */
export function SectionHeading({
  children,
  as: Tag = "h2",
  className,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={clsx(
        "display text-3xl sm:text-4xl md:text-5xl text-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

/** Primary CTA / link button. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const styles = {
    primary:
      "bg-ink text-paper hover:bg-accent hover:-translate-y-0.5 shadow-sm",
    secondary:
      "bg-transparent text-ink ring-1 ring-inset ring-ink/25 hover:ring-accent hover:text-accent",
    ghost: "bg-transparent text-ink hover:text-accent px-0",
  }[variant];

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(base, styles, className)}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={clsx(base, styles, className)}>
      {inner}
    </Link>
  );
}

/** Inline text link with animated underline. */
export function ArrowLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = clsx(
    "group inline-flex items-center gap-1.5 text-sm font-medium text-ink",
    className,
  );
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <span
        aria-hidden
        className="text-accent transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Thin hairline rule. */
export function Rule({ className }: { className?: string }) {
  return <hr className={clsx("border-0 border-t border-line", className)} />;
}
