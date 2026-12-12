import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { courseRepo, instructor } from '@/content';
import { CourseDetail } from '@/components/course/CourseDetail';
import { PageHero } from '@/components/layout/PageHero';
import { PhotoBanner } from '@/components/layout/PhotoBanner';
import { ButtonLink } from '@/components/ui/Button';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false; // only known slugs are valid

export function generateStaticParams() {
  return courseRepo.slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = courseRepo.bySlug(slug);
  return course ? { title: `${course.title} course`, description: course.summary } : {};
}

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;
  const course = courseRepo.bySlug(slug);
  if (!course) notFound();

  return (
    <>
      <PageHero
        eyebrow={course.eyebrow}
        title={course.title}
        summary={course.summary}
        badge={course.badge}
        actions={
          <ButtonLink href={`/register?course=${course.slug}`} variant="accent">
            Register for this course →
          </ButtonLink>
        }
      />
      <PhotoBanner src={course.image} alt={`${course.title} course`} />
      <CourseDetail course={course} instructor={instructor} />
    </>
  );
}
