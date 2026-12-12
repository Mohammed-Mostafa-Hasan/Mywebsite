import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  summary?: string;
  badge?: readonly string[];
  actions?: ReactNode;
  large?: boolean;
}

export function PageHero({ eyebrow, title, summary, badge, actions, large }: PageHeroProps) {
  const [badgeTitle, ...badgeLines] = badge ?? [];
  return (
    <section className={cx('hero', large && 'hero--large')}>
      <div className="hero__body">
        <p className="hero__eyebrow">{eyebrow}</p>
        <h1 className="hero__title">{title}</h1>
        {summary && <p className="hero__summary">{summary}</p>}
        {actions && <div className="hero__actions">{actions}</div>}
      </div>
      {badgeTitle && (
        <p className="hero__badge">
          <strong>{badgeTitle}</strong>
          {badgeLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      )}
    </section>
  );
}
