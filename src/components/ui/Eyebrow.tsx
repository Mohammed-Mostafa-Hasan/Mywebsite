import { cx } from '@/lib/utils';

export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return <p className={cx('eyebrow', className)}>{children}</p>;
}
