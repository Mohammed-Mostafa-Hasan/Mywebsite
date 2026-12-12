export const EDUCATION_LEVELS = [
  'High school',
  'Diploma',
  'Bachelor’s degree',
  'Master’s degree',
  'Doctorate',
  'Other',
] as const;

export type EducationLevel = (typeof EDUCATION_LEVELS)[number];
