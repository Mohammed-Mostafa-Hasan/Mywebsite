import type { Course } from '@/types/content';
import { pad2 } from '@/lib/utils';
import { ContentCard } from './ContentCard';

export function CourseCard({ course }: { course: Course }) {
  return (
    <ContentCard
      href={`/courses/${course.slug}`}
      eyebrow={`${pad2(course.order)} / COURSE`}
      title={course.title}
      summary={course.cardSummary}
      meta={course.cardMeta}
      image={course.image}
      imageAlt={`${course.title} course`}
      cta="View course"
    />
  );
}
