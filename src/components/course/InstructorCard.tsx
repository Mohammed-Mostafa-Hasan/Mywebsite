import Image from 'next/image';
import type { Instructor } from '@/types/content';

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <section className="card instructor">
      <h2 className="card__title card__title--lg">Meet your instructor</h2>
      <div className="instructor__row">
        <Image className="instructor__photo" src={instructor.photo} alt={instructor.name} width={120} height={166} />
        <div>
          <h3 className="instructor__name">{instructor.name}</h3>
          <p className="muted">{instructor.longBio}</p>
          <p className="small muted">{instructor.location}</p>
        </div>
      </div>
    </section>
  );
}
