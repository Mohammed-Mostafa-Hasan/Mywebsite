import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

interface InfoCardProps {
  tone?: 'default' | 'accent' | 'soft';
  label?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

/** Generic card used for cohort, project, outcome, support, etc. */
export function InfoCard({ tone = 'default', label, title, children, className }: InfoCardProps) {
  return (
    <section className={cx('card', `card--${tone}`, className)}>
      {label && <p className="eyebrow eyebrow--muted">{label}</p>}
      {title && <h3 className="card__title">{title}</h3>}
      {children}
    </section>
  );
}
