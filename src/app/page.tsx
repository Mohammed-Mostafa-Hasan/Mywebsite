import { courseRepo, solutionRepo } from '@/content';
import { CourseCard } from '@/components/cards/CourseCard';
import { SolutionCard } from '@/components/cards/SolutionCard';
import { PageHero } from '@/components/layout/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { pad2 } from '@/lib/utils';

export default function OverviewPage() {
  const courses = courseRepo.all();
  const solutions = solutionRepo.all();

  return (
    <>
      <PageHero
        large
        eyebrow="THETAUP / LEARN & BUILD"
        title={
          <>
            Learn the skills.
            <br />
            Build what’s next.
          </>
        }
        summary="Practical courses for curious minds. Digital solutions for ambitious teams."
        badge={[`${pad2(courses.length)} courses`, `${pad2(solutions.length)} digital solutions`]}
      />

      <section id="courses" className="section">
        <SectionHeading
          title="Find your next skill."
          description="Seven practical courses. Live guidance from Mohammad Mostafa. Projects that turn knowledge into action."
        />
        <div className="grid">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
          <aside className="promo">
            <p className="eyebrow eyebrow--muted">THETAUP / LEARN & BUILD</p>
            <h3 className="promo__title">One form. Seven possibilities.</h3>
            <p className="muted lead">
              Choose your course type in one registration form. Add your details once, then take the next step with ThetaUP.
            </p>
            <ButtonLink href="/register">Explore registration →</ButtonLink>
          </aside>
        </div>
      </section>

      <section id="solutions" className="section">
        <SectionHeading
          title="The right expertise. A real solution."
          description="Partner with ThetaUP to turn digital ambition into practical outcomes."
        />
        <div className="grid">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </section>
    </>
  );
}
