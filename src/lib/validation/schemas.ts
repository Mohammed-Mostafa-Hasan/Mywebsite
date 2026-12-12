import { z } from 'zod';
import { EDUCATION_LEVELS } from '@/config/form-options';
import { courseRepo, solutionRepo } from '@/content';
import { cleanText } from './fields';
import type { SubmissionPayloadMap, SubmissionType } from '@/types/submissions';

export const courseRegistrationSchema = z.object({
  courseSlug: cleanText(60).pipe(z.string().refine((slug) => courseRepo.has(slug), 'Select a course type')),
  name: cleanText(80).pipe(
    z
      .string()
      .min(2, 'Enter your full name')
      .regex(/^[\p{L}\p{M}' .-]+$/u, 'Use letters only'),
  ),
  phone: cleanText(25).pipe(z.string().regex(/^\+?[0-9 ()-]{7,20}$/, 'Include country code, e.g. +971 50 123 4567')),
  email: cleanText(120).pipe(z.string().email('Enter a valid email address')),
  location: cleanText(100).pipe(z.string().min(2, 'Enter city, country')),
  age: z.coerce
    .number({ invalid_type_error: 'Enter your age in years' })
    .int('Enter a whole number')
    .min(10, 'Minimum age is 10')
    .max(100, 'Enter a valid age'),
  education: cleanText(40).pipe(
    z.enum(EDUCATION_LEVELS, { errorMap: () => ({ message: 'Select your education level' }) }),
  ),
});

export const solutionInquirySchema = z.object({
  solutionSlug: cleanText(60).pipe(z.string().refine((slug) => solutionRepo.has(slug), 'Select a solution')),
  name: cleanText(80).pipe(z.string().min(2, 'Enter your full name')),
  email: cleanText(120).pipe(z.string().email('Enter a valid email address')),
  company: cleanText(100).optional(),
  message: cleanText(1000, { multiline: true }).pipe(z.string().min(10, 'Tell us a little more')),
});

/** One schema per submission type. The compiler forces every new type to register a schema. */
export const submissionSchemas: {
  [K in SubmissionType]: z.ZodType<SubmissionPayloadMap[K], z.ZodTypeDef, unknown>;
} = {
  course_registration: courseRegistrationSchema,
  solution_inquiry: solutionInquirySchema,
};
