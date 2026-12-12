import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@/lib/utils';

type Variant = 'primary' | 'accent' | 'link';

interface BaseProps {
  variant?: Variant;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

const classes = ({ variant = 'primary', fullWidth, className }: Omit<BaseProps, 'children'>) =>
  cx('btn', `btn--${variant}`, fullWidth && 'btn--block', className);

export function ButtonLink({ href, ...props }: BaseProps & { href: string }) {
  return (
    <Link href={href} className={classes(props)}>
      {props.children}
    </Link>
  );
}

export function Button({
  children,
  variant,
  fullWidth,
  className,
  type = 'button',
  ...rest
}: BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>) {
  return (
    <button type={type} className={classes({ variant, fullWidth, className })} {...rest}>
      {children}
    </button>
  );
}
