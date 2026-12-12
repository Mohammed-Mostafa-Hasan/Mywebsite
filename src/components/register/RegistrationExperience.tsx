'use client';

import type { ReactNode } from 'react';
import { ContentLayout } from '@/components/layout/ContentLayout';
import { useRegistrationForm } from '@/hooks/useRegistrationForm';
import { RegistrationForm } from './RegistrationForm';
import { RegistrationSteps } from './RegistrationSteps';

interface RegistrationExperienceProps {
  initialCourseSlug: string;
  aside: ReactNode; // server-rendered content passed into a client component
}

/** Owns the form state once and shares it with the step indicator and the form. */
export function RegistrationExperience({ initialCourseSlug, aside }: RegistrationExperienceProps) {
  const form = useRegistrationForm(initialCourseSlug);
  return (
    <ContentLayout sidebar={<RegistrationSteps currentStep={form.currentStep} />} aside={aside}>
      <RegistrationForm form={form} />
    </ContentLayout>
  );
}
