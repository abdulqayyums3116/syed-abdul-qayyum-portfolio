import { cn } from '@/lib/cn';

type Tone = 'mist' | 'paper';

const tones: Record<Tone, string> = {
  mist: 'bg-mist',
  paper: 'bg-paper ring-1 ring-inset ring-line',
};

export function Tag({ children, tone = 'mist', className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-md px-2.5 py-1 text-[0.8rem] font-medium text-slate', tones[tone], className)}>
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
