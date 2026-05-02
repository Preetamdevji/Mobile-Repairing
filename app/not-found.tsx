import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-4 min-h-[60vh]">
      <p className="text-gold-gradient [font-family:var(--font-heading)] font-bold text-8xl sm:text-9xl mb-6 leading-none select-none">
        404
      </p>

      <h1 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-3xl sm:text-4xl mb-4">
        Page Not Found
      </h1>

      <p className="text-[var(--color-text-muted)] text-lg max-w-md mb-10">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button href="/" variant="primary" size="lg">
          Back to Home
        </Button>
        <Button href="/portfolio" variant="secondary" size="lg">
          View Portfolio
        </Button>
      </div>
    </section>
  );
}
