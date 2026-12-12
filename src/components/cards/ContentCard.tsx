import Image from 'next/image';
import Link from 'next/link';

export interface ContentCardProps {
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  cta: string;
  meta?: string;
}

/** Reusable card: CourseCard and SolutionCard are thin wrappers around it. */
export function ContentCard({ href, eyebrow, title, summary, image, imageAlt, cta, meta }: ContentCardProps) {
  return (
    <article className="content-card">
      <div className="content-card__image">
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 400px" />
      </div>
      <p className="eyebrow eyebrow--muted">{eyebrow}</p>
      <h3 className="content-card__title">{title}</h3>
      <p className="muted">{summary}</p>
      {meta && <p className="small muted content-card__meta">{meta}</p>}
      <Link href={href} className="content-card__link">
        {cta} →
      </Link>
    </article>
  );
}
