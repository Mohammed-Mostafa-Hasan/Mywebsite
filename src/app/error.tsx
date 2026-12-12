'use client';

import { Button } from '@/components/ui/Button';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section empty">
      <h1 className="h2">Something went wrong.</h1>
      <p className="muted lead">Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>
    </section>
  );
}
