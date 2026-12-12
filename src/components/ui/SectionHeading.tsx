import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  description?: string;
  id?: string;
  aside?: ReactNode;
  as?: 'h2' | 'h3';
}

export function SectionHeading({ title, description, id, aside, as: Tag = 'h2' }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <Tag id={id} className="section-heading__title">
          {title}
        </Tag>
        {description && <p className="muted">{description}</p>}
      </div>
      {aside && <span className="small muted">{aside}</span>}
    </div>
  );
}
