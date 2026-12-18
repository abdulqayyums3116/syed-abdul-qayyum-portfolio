import { BrainCircuit, Code2, PenTool, TrendingUp, Users, Workflow, type LucideIcon } from 'lucide-react';
import type { ServiceId } from '@/content/services';

/** Colour and icon for each service, shared by the card and its visual. */
export const serviceLook: Record<ServiceId, { icon: LucideIcon; grad: string; text: string; wash: string; ring: string }> = {
  automation: { icon: Workflow, grad: 'from-violet to-fuchsia-500', text: 'text-violet', wash: 'bg-violet-wash/60', ring: 'ring-violet/10' },
  ai: { icon: BrainCircuit, grad: 'from-signal to-teal-400', text: 'text-emerald-600', wash: 'bg-signal-wash/70', ring: 'ring-signal/15' },
  web: { icon: Code2, grad: 'from-cobalt to-sky-400', text: 'text-cobalt', wash: 'bg-cobalt-wash/60', ring: 'ring-cobalt/10' },
  growth: { icon: TrendingUp, grad: 'from-sun to-orange-500', text: 'text-amber-600', wash: 'bg-sun-wash/70', ring: 'ring-sun/15' },
  design: { icon: PenTool, grad: 'from-rose to-orange-400', text: 'text-rose', wash: 'bg-rose-wash/60', ring: 'ring-rose/10' },
  leadership: { icon: Users, grad: 'from-ink-soft to-slate', text: 'text-ink', wash: 'bg-mist/70', ring: 'ring-line' },
};
