import { instructor, courseRepo } from '@/content';
import { InfoCard } from '@/components/ui/InfoCard';

export function RegistrationAside() {
  return (
    <>
      <InfoCard tone="soft" title="Find the right next step.">
        <p className="card__strong">
          Choose from {courseRepo.all().length === 7 ? 'seven' : courseRepo.all().length} practical courses led by {instructor.name}.
        </p>
      </InfoCard>
      <section>
        <p className="eyebrow eyebrow--muted">INSTRUCTOR</p>
        <h3 className="instructor__name">{instructor.name}</h3>
        <p className="muted">{instructor.shortBio}</p>
      </section>
    </>
  );
}
