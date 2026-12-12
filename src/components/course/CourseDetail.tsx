import type { Course, Instructor } from '@/types/content';
import { solutionRepo } from '@/content';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { InfoCard } from '@/components/ui/InfoCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StepList } from '@/components/ui/StepList';
import { ContentLayout } from '@/components/layout/ContentLayout';
import { ExploreSidebar } from '@/components/layout/ExploreSidebar';
import { CohortCard } from './CohortCard';
import { InstructorCard } from './InstructorCard';

export function CourseDetail({ course, instructor }: { course: Course; instructor: Instructor }) {
  const relatedSolution = solutionRepo.bySlug(course.relatedSolutionSlug);

  return (
    <ContentLayout
      sidebar={<ExploreSidebar activeKind="course" activeSlug={course.slug} />}
      aside={
        <>
          <CohortCard cohort={course.cohort} />
          <InfoCard tone="accent" label="YOUR FINAL PROJECT" className="card--tall">
            <p className="card__strong">{course.finalProject}</p>
          </InfoCard>
          {relatedSolution && (
            <>
              <ButtonLink href={`/solutions/${relatedSolution.slug}`} fullWidth>
                Explore the related solution →
              </ButtonLink>
              <p className="small muted">See how these skills solve real business needs.</p>
            </>
          )}
        </>
      }
    >
      <Eyebrow className="eyebrow--muted">COURSE OVERVIEW</Eyebrow>
      <h2 className="h2">{course.overview.headline}</h2>
      <p className="muted lead">{course.overview.intro}</p>

      <InfoCard tone="soft" label="WHAT YOU’LL LEARN">
        <p className="card__strong">{course.overview.learn.join('   /   ')}</p>
      </InfoCard>

      <SectionHeading title="Syllabus" aside={course.moduleCount} />
      <StepList items={course.modules.map((m) => ({ marker: m.range, title: m.title, description: m.description }))} />

      <InstructorCard instructor={instructor} />
    </ContentLayout>
  );
}
