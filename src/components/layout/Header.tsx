'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site';
import { cx } from '@/lib/utils';
import { ButtonLink } from '@/components/ui/Button';

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="header">
      <Link href="/" className="header__logo" aria-label="ThetaUP home">
        <Image src="/images/logo.webp" alt="ThetaUP" width={113} height={84} priority />
      </Link>

      <button
        type="button"
        className="header__toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>

      <nav id="primary-nav" className={cx('header__nav', menuOpen && 'is-open')} aria-label="Primary">
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cx('header__link', pathname === item.href && 'is-active')}
            aria-current={pathname === item.href ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
        {menuOpen && (
          <ButtonLink href="/#courses" fullWidth>
            Explore courses →
          </ButtonLink>
        )}
      </nav>

      <div className="header__cta">
        <ButtonLink href="/#courses">Explore courses →</ButtonLink>
      </div>
    </header>
  );
}
