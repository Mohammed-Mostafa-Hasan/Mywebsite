import type { Course, Solution } from '@/types/content';
import { coursesData } from './courses';
import { solutionsData } from './solutions';
import { createRepository } from './repository';

export const courseRepo = createRepository<Course>(coursesData);
export const solutionRepo = createRepository<Solution>(solutionsData);
export { instructor } from './instructor';
