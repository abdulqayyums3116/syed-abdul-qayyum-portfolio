import { cn } from '@/lib/cn';

type Props = {
  id?: string;
  tone?: 'paper' | 'mist';
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
};

/** Vertical rhythm for every page section. */
export function Section({ id, tone = 'paper', className, children, labelledBy }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('py-16 sm:py-20 lg:py-24', tone === 'mist' && 'bg-mist', className)}
    >
      <div className="container">{children}</div>
    </section>
  );
}

type HeaderProps = {
  id: string;
  title: string;
  intro?: string;
  action?: React.ReactNode;
  className?: string;
};

export function SectionHeader({ id, title, intro, action, className }: HeaderProps) {
  return (
    <div className={cn('mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        <h2 id={id} className="text-display-md font-semibold">
          {title}
        </h2>
        {intro && <p className="mt-3 text-slate">{intro}</p>}
      </div>
      {action}
    </div>
  );
}
