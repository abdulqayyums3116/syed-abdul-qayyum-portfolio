import type { ProjectCategory } from '@/types/content';
import { categoryStyle } from '@/lib/categories';
import { cn } from '@/lib/cn';

export function CategoryChip({ category, className }: { category: ProjectCategory; className?: string }) {
  const { icon: Icon, short, chip } = categoryStyle[category];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ring-1 ring-inset', chip, className)}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {short}
    </span>
  );
}
