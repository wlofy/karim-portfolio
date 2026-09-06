import { clsx } from "@/lib/clsx";

type Stat = { value: string; unit?: string; label: string };

/** Horizontal proof strip of big numbers (home + about). */
export function StatStrip({
  items,
  className,
}: {
  items: readonly Stat[];
  className?: string;
}) {
  return (
    <dl
      className={clsx(
        "grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5",
        className,
      )}
    >
      {items.map((s, i) => (
        <div key={i} className="border-t-2 border-ink pt-4">
          <dt className="display text-4xl sm:text-5xl text-ink flex items-baseline gap-1">
            {s.value}
            {s.unit ? (
              <span className="text-xl text-accent">{s.unit}</span>
            ) : null}
          </dt>
          <dd className="mt-2 text-sm leading-snug text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A single large stat callout used inside case-study "Results". */
export function ResultStat({
  value,
  label,
  muted,
}: {
  value: string;
  label: string;
  muted?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-6">
      <p
        className={clsx(
          "display text-4xl sm:text-5xl",
          muted ? "text-muted" : "text-accent",
        )}
      >
        {value}
      </p>
      <p className="mt-2 text-sm leading-snug text-ink-soft">{label}</p>
    </div>
  );
}
