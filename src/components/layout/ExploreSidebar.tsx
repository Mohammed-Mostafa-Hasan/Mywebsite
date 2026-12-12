import Link from 'next/link';
import { courseRepo, solutionRepo } from '@/content';
import { siteConfig } from '@/config/site';
import { cx } from '@/lib/utils';

interface ExploreSidebarProps {
  activeKind?: 'course' | 'solution';
  activeSlug?: string;
}

export function ExploreSidebar({ activeKind, activeSlug }: ExploreSidebarProps) {
  const groups = [
    { kind: 'course' as const, title: 'Courses', base: '/courses', items: courseRepo.all() },
    { kind: 'solution' as const, title: 'Solutions', base: '/solutions', items: solutionRepo.all() },
  ];

  return (
    <nav className="sidebar" aria-label="Explore">
      <p className="eyebrow eyebrow--muted">EXPLORE</p>
      {groups.map((group) => (
        <div key={group.kind} className="sidebar__group">
          <h2 className="sidebar__title">{group.title}</h2>
          <ul>
            {group.items.map((item) => {
              const active = activeKind === group.kind && activeSlug === item.slug;
              return (
                <li key={item.slug}>
                  <Link
                    href={`${group.base}/${item.slug}`}
                    className={cx('sidebar__link', active && 'is-active')}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <Link href="/" className="sidebar__back">
        ← Back to overview
      </Link>
      <p className="sidebar__brand">
        THETAUP
        <br />
        {siteConfig.tagline}
      </p>
    </nav>
  );
}
