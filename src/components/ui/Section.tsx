import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

type Tone = 'snow' | 'paper' | 'mist';

type Props = {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
};

const tones: Record<Tone, string> = {
  snow: 'bg-snow',
  paper: 'bg-paper',
  mist: 'bg-gradient-to-b from-mist/70 to-snow',
};

/** Vertical rhythm for every page section. */
export function Section({ id, tone = 'snow', className, children, labelledBy }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative py-20 sm:py-24 lg:py-28', tones[tone], className)}>
      <div className="container">{children}</div>
    </section>
  );
}

type HeaderProps = {
  id: string;
  title: React.ReactNode;
  kicker?: string;
  intro?: string;
  action?: React.ReactNode;
  className?: string;
  center?: boolean;
};

export function SectionHeader({ id, title, kicker, intro, action, className, center }: HeaderProps) {
  return (
    <Reveal
      className={cn(
        'mb-12 flex flex-col gap-5 sm:mb-14',
        center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', center && 'mx-auto')}>
        {kicker && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cobalt-wash px-3.5 py-1 text-sm font-semibold text-cobalt">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden />
            {kicker}
          </p>
        )}
        <h2 id={id} className="text-display-lg font-bold">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg text-slate">{intro}</p>}
      </div>
      {action}
    </Reveal>
  );
}
