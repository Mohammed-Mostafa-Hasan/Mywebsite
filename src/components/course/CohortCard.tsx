import type { CourseCohort } from '@/types/content';
import { InfoCard } from '@/components/ui/InfoCard';

export function CohortCard({ cohort }: { cohort: CourseCohort }) {
  const facts: Array<[string, string]> = [
    ['Duration', cohort.duration],
    ['Level', cohort.level],
    ['Format', cohort.format],
  ];
  return (
    <InfoCard label="NEXT COHORT">
      <p className="card__big">{cohort.date}</p>
      <p className="eyebrow eyebrow--muted">START TIME</p>
      <p className="card__medium">{cohort.time}</p>
      <p className="small muted">{cohort.schedule}</p>
      <dl className="facts">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="small muted">Tools you’ll use</p>
      <p className="card__strong">{cohort.tools}</p>
      <p className="pill">{cohort.perk}</p>
    </InfoCard>
  );
}
