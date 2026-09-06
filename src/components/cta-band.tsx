import { Container } from "./container";
import { ButtonLink } from "./ui";

/** Full-width closing call-to-action band (dark, high contrast). */
export function CtaBand({
  heading,
  sub,
  buttonLabel,
  buttonHref,
  buttonExternal,
}: {
  heading: string;
  sub?: string;
  buttonLabel: string;
  buttonHref: string;
  buttonExternal?: boolean;
}) {
  return (
    <section className="mt-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          />
          <div className="relative">
            <h2 className="display mx-auto max-w-2xl text-3xl text-paper sm:text-5xl">
              {heading}
            </h2>
            {sub ? (
              <p className="mx-auto mt-4 max-w-xl text-lg text-paper/70">
                {sub}
              </p>
            ) : null}
            <div className="mt-8 flex justify-center">
              <ButtonLink
                href={buttonHref}
                external={buttonExternal}
                className="bg-accent text-paper hover:bg-paper hover:!text-ink"
              >
                {buttonLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
