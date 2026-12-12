import type { Metadata } from 'next';
import { courseRepo } from '@/content';
import { PageHero } from '@/components/layout/PageHero';
import { RegistrationAside } from '@/components/register/RegistrationAside';
import { RegistrationExperience } from '@/components/register/RegistrationExperience';

export const metadata: Metadata = { title: 'Course registration' };

interface PageProps {
  searchParams: Promise<{ course?: string | string[] }>;
}

export default async function RegisterPage({ searchParams }: PageProps) {
  const { course } = await searchParams;
  const initialCourseSlug = typeof course === 'string' && courseRepo.has(course) ? course : '';

  return (
    <>
      <PageHero
        eyebrow="THETAUP / COURSE REGISTRATION"
        title="One form. Your next step."
        summary="Choose a course type, then add your personal details."
      />
      <RegistrationExperience initialCourseSlug={initialCourseSlug} aside={<RegistrationAside />} />
    </>
  );
}
