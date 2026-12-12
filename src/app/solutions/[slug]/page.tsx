import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { solutionRepo } from '@/content';
import { PageHero } from '@/components/layout/PageHero';
import { PhotoBanner } from '@/components/layout/PhotoBanner';
import { SolutionDetail } from '@/components/solution/SolutionDetail';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionRepo.slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionRepo.bySlug(slug);
  return solution ? { title: `${solution.title} solution`, description: solution.summary } : {};
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = solutionRepo.bySlug(slug);
  if (!solution) notFound();

  return (
    <>
      <PageHero eyebrow={solution.eyebrow} title={solution.title} summary={solution.summary} badge={solution.badge} />
      <PhotoBanner src={solution.image} alt={`${solution.title} solution`} />
      <SolutionDetail solution={solution} />
    </>
  );
}
