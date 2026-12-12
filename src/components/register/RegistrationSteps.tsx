'use client';

import Link from 'next/link';
import { cx, pad2 } from '@/lib/utils';

const STEPS = [
  { id: 'step-course', label: 'Choose a course type' },
  { id: 'step-details', label: 'Add your details' },
  { id: 'step-confirmation', label: 'Confirmation' },
] as const;

interface RegistrationStepsProps {
  currentStep: 1 | 2 | 3;
}

export function RegistrationSteps({ currentStep }: RegistrationStepsProps) {
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <nav aria-label="Registration progress" className="sidebar">
      <p className="eyebrow eyebrow--muted">REGISTRATION</p>
      <ol className="steps">
        {STEPS.map((step, index) => {
          const number = index + 1;
          const state = number === currentStep ? 'is-current' : number < currentStep ? 'is-done' : '';
          const clickable = currentStep !== 3 && number < 3;
          return (
            <li key={step.id}>
              <button
                type="button"
                className={cx('steps__item', state)}
                aria-current={number === currentStep ? 'step' : undefined}
                disabled={!clickable}
                onClick={() => goTo(step.id)}
              >
                <span>{pad2(number)}</span> {step.label}
              </button>
            </li>
          );
        })}
      </ol>
      <Link href="/#courses" className="sidebar__back">
        ← Browse courses
      </Link>
    </nav>
  );
}
