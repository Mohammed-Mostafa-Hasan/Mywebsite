import type { SubmissionType } from '@/types/submissions';

/** Firestore collection per submission type. */
export const COLLECTIONS: Record<SubmissionType, string> = {
  course_registration: 'courseRegistrations',
  solution_inquiry: 'solutionInquiries',
};
