import type { Solution } from '@/types/content';
import { ContentCard } from './ContentCard';

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <ContentCard
      href={`/solutions/${solution.slug}`}
      eyebrow="SOLUTION"
      title={solution.title}
      summary={solution.cardSummary}
      image={solution.image}
      imageAlt={`${solution.title} solution`}
      cta="Explore solution"
    />
  );
}
