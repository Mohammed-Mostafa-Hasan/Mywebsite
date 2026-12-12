export interface Sluggable {
  slug: string;
  order: number;
}

export interface ContentRepository<T extends Sluggable> {
  all(): readonly T[];
  bySlug(slug: string): T | undefined;
  has(slug: string): boolean;
  slugs(): string[];
}

/** Generic in-memory repository. Swap the body for a CMS/database call later without touching pages. */
export function createRepository<T extends Sluggable>(items: readonly T[]): ContentRepository<T> {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const map = new Map<string, T>(sorted.map((item) => [item.slug, item]));
  return {
    all: () => sorted,
    bySlug: (slug) => map.get(slug),
    has: (slug) => map.has(slug),
    slugs: () => sorted.map((item) => item.slug),
  };
}
