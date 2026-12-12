/** Shared shape for any routable content item. Extend this for new content kinds. */
export interface BaseContent {
  id: string;
  slug: string;
  order: number;
  title: string;
  eyebrow: string;
  summary: string;
  cardSummary: string;
  badge: readonly string[];
  image: string;
}

export interface CourseModule {
  range: string;
  title: string;
  description: string;
}

export interface CourseCohort {
  date: string;
  time: string;
  schedule: string;
  duration: string;
  level: string;
  format: string;
  tools: string;
  perk: string;
}

export interface Course extends BaseContent {
  cardMeta: string;
  overview: { headline: string; intro: string; learn: readonly string[] };
  moduleCount: string;
  modules: readonly CourseModule[];
  cohort: CourseCohort;
  finalProject: string;
  relatedSolutionSlug: string;
}

export interface SolutionStep {
  number: string;
  title: string;
  description: string;
}

export interface Solution extends BaseContent {
  headline: string;
  body: string;
  outcome: string;
  steps: readonly SolutionStep[];
  audience: string;
  delivery: string;
  scope: string;
  team: string;
  tech: string;
  included: readonly string[];
  support: string;
  relatedCourseSlug: string;
}

export interface Instructor {
  name: string;
  shortBio: string;
  longBio: string;
  location: string;
  photo: string;
}

export interface NavLink {
  label: string;
  href: string;
}
