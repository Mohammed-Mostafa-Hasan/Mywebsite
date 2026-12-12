'use client';

import Link from 'next/link';
import { courseRepo } from '@/content';
import { EDUCATION_LEVELS } from '@/config/form-options';
import { Button } from '@/components/ui/Button';
import { Listbox, type ListboxOption } from '@/components/ui/Listbox';
import { SelectField } from '@/components/ui/SelectField';
import { TextField } from '@/components/ui/TextField';
import type { RegistrationFormState } from '@/hooks/useRegistrationForm';

const COURSE_OPTIONS: readonly ListboxOption[] = courseRepo.all().map((course) => ({
  value: course.slug,
  label: course.title,
}));

export function RegistrationForm({ form }: { form: RegistrationFormState }) {
  const { values, errors, status, courseSlug, formError, usingSample } = form;
  const submitting = status === 'submitting';

  // Conditional render: confirmation replaces the form after a successful submit.
  if (status === 'success') {
    const course = courseRepo.bySlug(form.submittedCourse);
    return (
      <section id="step-confirmation" className="card card--form" aria-live="polite">
        <h2 className="h2">Registration received.</h2>
        <p className="muted lead">
          Thank you{values.name ? `, ${values.name.split(' ')[0]}` : ''}! We saved your registration
          {course ? ` for ${course.title}` : ''} and will contact you at {values.email}.
        </p>
        <div className="form-actions">
          {course && (
            <Link className="btn btn--primary" href={`/courses/${course.slug}`}>
              View course →
            </Link>
          )}
          <Button variant="link" onClick={form.reset}>
            Register for another course →
          </Button>
        </div>
      </section>
    );
  }

  return (
    <form className="card card--form" onSubmit={form.handleSubmit} noValidate>
      <h2 className="h2">Course registration</h2>
      <p className="muted">Select any course below. Your details are entered only once.</p>

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" defaultValue="" />

      <div id="step-course">
        <Listbox
          name="courseSlug"
          label="Course type"
          options={COURSE_OPTIONS}
          value={courseSlug}
          onChange={form.selectCourse}
          placeholder="Select a course type"
          error={errors.courseSlug}
          disabled={submitting}
        />
      </div>

      <div id="step-details" className="form-head">
        <h3 className="card__title card__title--lg">Your details</h3>
        <Button variant="link" onClick={form.toggleSample} disabled={submitting}>
          {usingSample ? 'Clear sample details →' : 'Use sample details →'}
        </Button>
      </div>

      <div className="form-grid">
        <TextField id="name" name="name" label="Name" value={values.name} onChange={(v) => form.setField('name', v)} placeholder="Your full name" autoComplete="name" error={errors.name} maxLength={80} disabled={submitting} />
        <TextField id="phone" name="phone" label="Phone number" type="tel" inputMode="tel" value={values.phone} onChange={(v) => form.setField('phone', v)} placeholder="Include country code" autoComplete="tel" error={errors.phone} maxLength={25} disabled={submitting} />
        <TextField id="email" name="email" label="Email" type="email" inputMode="email" value={values.email} onChange={(v) => form.setField('email', v)} placeholder="you@example.com" autoComplete="email" error={errors.email} maxLength={120} disabled={submitting} />
        <TextField id="location" name="location" label="Location" value={values.location} onChange={(v) => form.setField('location', v)} placeholder="City, country" autoComplete="address-level2" error={errors.location} maxLength={100} disabled={submitting} />
        <TextField id="age" name="age" label="Age" type="number" inputMode="numeric" value={values.age} onChange={(v) => form.setField('age', v)} placeholder="Your age in years" error={errors.age} disabled={submitting} />
        <SelectField id="education" name="education" label="Education" value={values.education} options={EDUCATION_LEVELS} onChange={(v) => form.setField('education', v)} placeholder="Highest education level" error={errors.education} disabled={submitting} />
      </div>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <Button type="submit" fullWidth disabled={!courseSlug || submitting}>
        {submitting ? 'Sending…' : 'Complete registration →'}
      </Button>
      <p className="small muted">Your details are used only to contact you about this course.</p>
    </form>
  );
}
