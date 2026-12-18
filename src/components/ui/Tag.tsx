import { cn } from '@/lib/cn';

type Tone = 'mist' | 'paper';

const tones: Record<Tone, string> = {
  mist: 'bg-mist text-ink-soft',
  paper: 'bg-paper text-ink-soft ring-1 ring-inset ring-line',
};

export function Tag({ children, tone = 'mist', className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-[0.8rem] font-medium', tones[tone], className)}>
      {children}
    </span>
  );
}

export function TagList({ items, tone, className }: { items: readonly string[]; tone?: Tone; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag tone={tone}>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
