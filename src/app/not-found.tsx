import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="section empty">
      <p className="eyebrow eyebrow--muted">404</p>
      <h1 className="h2">We couldn’t find that page.</h1>
      <p className="muted lead">The course or solution may have moved.</p>
      <ButtonLink href="/">Back to overview →</ButtonLink>
    </section>
  );
}
