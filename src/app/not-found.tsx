import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="text-slate">Error 404</p>
      <h1 className="mt-3 text-display-lg font-semibold">This page doesn&apos;t exist</h1>
      <p className="mt-4 max-w-prose text-lg text-slate">The link may be old, or the page has moved. Try the work page or go back home.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/projects">See my work</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Go to the home page
        </ButtonLink>
      </div>
    </section>
  );
}
