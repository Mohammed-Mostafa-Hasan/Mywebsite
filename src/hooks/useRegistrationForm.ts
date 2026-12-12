'use client';

import { useCallback, useState, type FormEvent } from 'react';
import { appEvents } from '@/lib/events/appEvents';
import { postSubmission } from '@/lib/api/client';
import { formDataToObject } from '@/lib/forms/formData';
import { courseRegistrationSchema } from '@/lib/validation/schemas';
import { zodToFieldErrors, type FieldErrors } from '@/lib/validation/errors';

export interface RegistrationValues {
  name: string;
  phone: string;
  email: string;
  location: string;
  age: string;
  education: string;
}

export type RegistrationStatus = 'idle' | 'submitting' | 'success';

const EMPTY_VALUES: RegistrationValues = { name: '', phone: '', email: '', location: '', age: '', education: '' };
const SAMPLE_VALUES: RegistrationValues = {
  name: 'Alex Morgan',
  phone: '+1 202-555-0147',
  email: 'alex.morgan@example.com',
  location: 'London, United Kingdom',
  age: '24',
  education: 'Bachelor’s degree',
};

export function useRegistrationForm(initialCourseSlug = '') {
  const [courseSlug, setCourseSlug] = useState(initialCourseSlug);
  const [values, setValues] = useState<RegistrationValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<RegistrationStatus>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [usingSample, setUsingSample] = useState(false);
  const [submittedCourse, setSubmittedCourse] = useState('');

  const clearError = useCallback((name: string) => {
    setErrors((current) => {
      if (!(name in current)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }, []);

  const setField = useCallback(
    (name: keyof RegistrationValues, value: string) => {
      setValues((current) => ({ ...current, [name]: value }));
      setUsingSample(false);
      clearError(name);
    },
    [clearError],
  );

  const selectCourse = useCallback(
    (slug: string) => {
      setCourseSlug(slug);
      clearError('courseSlug');
    },
    [clearError],
  );

  const toggleSample = useCallback(() => {
    setValues(usingSample ? EMPTY_VALUES : SAMPLE_VALUES);
    setErrors({});
    setUsingSample((current) => !current);
  }, [usingSample]);

  const reset = useCallback(() => {
    setCourseSlug('');
    setValues(EMPTY_VALUES);
    setErrors({});
    setFormError(null);
    setUsingSample(false);
    setStatus('idle');
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (status === 'submitting') return;
      const form = event.currentTarget;

      // Single source of truth: read everything from the DOM FormData.
      const { website = '', ...fields } = formDataToObject(new FormData(form));
      const parsed = courseRegistrationSchema.safeParse(fields);

      if (!parsed.success) {
        setErrors(zodToFieldErrors(parsed.error));
        setFormError(null);
        requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
        return;
      }

      setStatus('submitting');
      setFormError(null);
      appEvents.emit('registration:submitted', { courseSlug: parsed.data.courseSlug });

      const result = await postSubmission('course_registration', parsed.data, website);
      if (result.ok) {
        setSubmittedCourse(parsed.data.courseSlug);
        setStatus('success');
        appEvents.emit('registration:success', { id: result.data.id, courseSlug: parsed.data.courseSlug });
        appEvents.emit('toast:show', { tone: 'success', title: 'Registration received', description: 'We will contact you soon.' });
        return;
      }

      setStatus('idle');
      if (result.error.fieldErrors) setErrors(result.error.fieldErrors);
      setFormError(result.error.message);
      appEvents.emit('registration:error', { message: result.error.message });
      appEvents.emit('toast:show', { tone: 'error', title: 'Could not register', description: result.error.message });
    },
    [status],
  );

  const currentStep: 1 | 2 | 3 = status === 'success' ? 3 : courseSlug ? 2 : 1;

  return {
    courseSlug,
    submittedCourse,
    values,
    errors,
    status,
    formError,
    usingSample,
    currentStep,
    setField,
    selectCourse,
    toggleSample,
    reset,
    handleSubmit,
  };
}

export type RegistrationFormState = ReturnType<typeof useRegistrationForm>;
