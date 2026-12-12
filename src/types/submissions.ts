import type { EducationLevel } from '@/config/form-options';

/**
 * Scalable content types for posted data.
 * To add a new form: 1) add the key here, 2) add its payload type,
 * 3) add a zod schema in lib/validation/schemas.ts, 4) add a collection in lib/gcp/collections.ts.
 */
export const SUBMISSION_TYPES = ['course_registration', 'solution_inquiry'] as const;
export type SubmissionType = (typeof SUBMISSION_TYPES)[number];

export type CourseRegistrationPayload = {
  courseSlug: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  age: number;
  education: EducationLevel;
};

export type SolutionInquiryPayload = {
  solutionSlug: string;
  name: string;
  email: string;
  company?: string;
  message: string;
};

export interface SubmissionPayloadMap {
  course_registration: CourseRegistrationPayload;
  solution_inquiry: SolutionInquiryPayload;
}

export type SubmissionEnvelope = {
  [K in SubmissionType]: { type: K; payload: SubmissionPayloadMap[K] };
}[SubmissionType];

export type StoredSubmission = SubmissionEnvelope & {
  id: string;
  createdAt: string;
  status: 'received';
  meta: { ip: string; userAgent: string };
};

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: string; message: string; fieldErrors?: Record<string, string> } };
