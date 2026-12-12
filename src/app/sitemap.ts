import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { courseRepo, solutionRepo } from '@/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/register', ...courseRepo.slugs().map((s) => `/courses/${s}`), ...solutionRepo.slugs().map((s) => `/solutions/${s}`)];
  return routes.map((route) => ({ url: `${siteConfig.url}${route}`, lastModified: new Date() }));
}
