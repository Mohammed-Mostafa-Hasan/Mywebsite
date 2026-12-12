import type { ReactNode } from 'react';

interface ContentLayoutProps {
  sidebar: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}

/** Sidebar | main | aside grid shared by course, solution and registration pages. */
export function ContentLayout({ sidebar, aside, children }: ContentLayoutProps) {
  return (
    <div className="layout">
      <aside className="layout__sidebar">{sidebar}</aside>
      <div className="layout__main">{children}</div>
      {aside && <aside className="layout__aside">{aside}</aside>}
    </div>
  );
}
