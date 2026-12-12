import type { NavLink } from '@/types/content';

interface SocialLink {
  label: string;
  short: string;
  href: string;
}

export const siteConfig = {
  name: 'ThetaUP',
  description:
    'Practical live courses and digital solutions: digital marketing, mobile, web, desktop, UX/UI, AI and data analysis.',
  tagline: 'Learn technology. Apply it.',
  missionLines: ['ThetaUP', ' helping people learn technology and companies use it.'],
  slogan: 'Learn with purpose. Build with confidence.',
  footnote: 'Course & service preview · 2026',
  phones: ['+201070702071', '+971506481805'],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  nav: [
    { label: 'Overview', href: '/' },
    { label: 'Courses', href: '/#courses' },
    { label: 'Solutions', href: '/#solutions' },
  ] satisfies NavLink[],
  // TODO: replace with the real ThetaUP profile URLs.
  socials: [
    { label: 'Facebook', short: 'f', href: 'https://www.facebook.com/' },
    { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/' },
  ] satisfies SocialLink[],
} as const;
