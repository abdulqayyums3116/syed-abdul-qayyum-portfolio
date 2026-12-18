import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'dark' | 'quiet' | 'light';

const variants: Record<Variant, string> = {
  primary: 'btn-shine bg-brand text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(47,91,255,0.7)]',
  secondary: 'bg-paper text-ink ring-1 ring-inset ring-line shadow-soft hover:-translate-y-0.5 hover:ring-cobalt/40',
  dark: 'btn-shine bg-ink text-white hover:-translate-y-0.5 hover:bg-ink-soft',
  light: 'bg-white text-ink hover:-translate-y-0.5 shadow-soft',
  quiet: 'text-ink hover:text-cobalt px-0',
};

export const buttonClasses = (variant: Variant = 'primary', className?: string) =>
  cn(
    'relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-6 text-[0.95rem] font-semibold transition-all duration-300',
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
