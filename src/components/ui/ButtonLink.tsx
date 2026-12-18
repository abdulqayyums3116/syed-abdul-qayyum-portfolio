import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'quiet';

const variants: Record<Variant, string> = {
  primary: 'bg-cobalt text-white hover:bg-cobalt-deep shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_8px_20px_-8px_rgba(38,71,217,0.55)]',
  secondary: 'bg-paper text-ink ring-1 ring-inset ring-line hover:ring-ink/30',
  quiet: 'text-ink hover:text-cobalt px-0',
};

export const buttonClasses = (variant: Variant = 'primary', className?: string) =>
  cn(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium transition-colors',
    variants[variant],
    className,
  );

type Props = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
};

/** A link styled as a button. External links open in a new tab. */
export function ButtonLink({ variant = 'primary', className, icon, external, children, ...props }: Props) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Link className={buttonClasses(variant, className)} {...externalProps} {...props}>
      {children}
      {icon}
    </Link>
  );
}
