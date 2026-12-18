import { Bot, Code2, PenTool, Workflow, type LucideIcon } from 'lucide-react';
import type { ProjectCategory } from '@/types/content';

/** Colour and icon for each project group, kept from the previous site's colour coding. */
export const categoryStyle: Record<ProjectCategory, { icon: LucideIcon; short: string; chip: string; dot: string; grad: string }> = {
  web: { icon: Code2, short: 'Full stack', chip: 'bg-sky-50 text-sky-700 ring-sky-200', dot: 'bg-cat-web', grad: 'from-sky-500 to-cobalt' },
  make: { icon: Workflow, short: 'Make.com', chip: 'bg-violet-wash text-violet ring-violet/25', dot: 'bg-cat-make', grad: 'from-violet to-fuchsia-500' },
  n8n: { icon: Bot, short: 'n8n', chip: 'bg-signal-wash text-emerald-700 ring-emerald-200', dot: 'bg-cat-n8n', grad: 'from-emerald-500 to-aqua' },
  design: { icon: PenTool, short: 'UI/UX', chip: 'bg-rose-wash text-rose ring-rose/25', dot: 'bg-cat-design', grad: 'from-rose to-orange-400' },
};
