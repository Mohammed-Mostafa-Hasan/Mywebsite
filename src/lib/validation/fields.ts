import { z } from 'zod';
import { sanitizeText, type SanitizeOptions } from '@/lib/security/sanitize';

/** A string that is sanitised BEFORE it is validated. Pipe it into stricter rules. */
export const cleanText = (maxLength: number, options: Omit<SanitizeOptions, 'maxLength'> = {}) =>
  z
    .string({ required_error: 'This field is required', invalid_type_error: 'Invalid value' })
    .transform((value) => sanitizeText(value, { maxLength, ...options }));
