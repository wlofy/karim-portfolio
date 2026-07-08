import { Container } from "@/components/container";
import { Eyebrow, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container className="text-center">
        <Eyebrow>Error 404</Eyebrow>
        <p className="display mt-6 text-7xl leading-none text-ink sm:text-9xl">
          <span className="text-accent">404</span>
        </p>
        <p className="mx-auto mt-6 max-w-md text-lg text-ink-soft">
          This page took a wrong turn. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/">Back home</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
