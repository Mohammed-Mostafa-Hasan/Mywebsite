import type { Solution } from '@/types/content';
import { courseRepo } from '@/content';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { InfoCard } from '@/components/ui/InfoCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StepList } from '@/components/ui/StepList';
import { ContentLayout } from '@/components/layout/ContentLayout';
import { ExploreSidebar } from '@/components/layout/ExploreSidebar';
import { pad2 } from '@/lib/utils';

export function SolutionDetail({ solution }: { solution: Solution }) {
  const relatedCourse = courseRepo.bySlug(solution.relatedCourseSlug);

  return (
    <ContentLayout
      sidebar={<ExploreSidebar activeKind="solution" activeSlug={solution.slug} />}
      aside={
        <>
          <InfoCard label="TYPICAL DELIVERY">
            <p className="card__big">{solution.delivery}</p>
            <p className="small muted">{solution.scope}</p>
            <p className="small muted card__gap">Your team</p>
            <p className="card__strong">{solution.team}</p>
            <p className="small muted card__gap">Technology & platforms</p>
            <p className="card__strong">{solution.tech}</p>
          </InfoCard>
          <InfoCard tone="accent" label="WHAT’S INCLUDED">
            <ul className="included">
              {solution.included.map((item, index) => (
                <li key={item}>
                  <span>{pad2(index + 1)}</span> {item}
                </li>
              ))}
            </ul>
          </InfoCard>
          {relatedCourse && (
            <>
              <ButtonLink href={`/courses/${relatedCourse.slug}`} fullWidth>
                Learn these skills yourself →
              </ButtonLink>
              <p className="small muted">Explore the related instructor-led course.</p>
            </>
          )}
          <InfoCard title="Support beyond launch">
            <p className="small muted">{solution.support}</p>
          </InfoCard>
        </>
      }
    >
      <Eyebrow className="eyebrow--muted">SOLUTION OVERVIEW</Eyebrow>
      <h2 className="h2">{solution.headline}</h2>
      <p className="muted lead">{solution.body}</p>

      <InfoCard tone="soft" label="THE OUTCOME">
        <p className="card__strong">{solution.outcome}</p>
      </InfoCard>

      <SectionHeading title="How we work" />
      <StepList items={solution.steps.map((s) => ({ marker: s.number, title: s.title, description: s.description }))} />

      <SectionHeading title="Built for your next chapter" description={solution.audience} />
    </ContentLayout>
  );
}
