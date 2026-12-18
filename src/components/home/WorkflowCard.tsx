import { Bot, Check, MessageSquareText, MousePointerClick } from 'lucide-react';

const steps = [
  { icon: MousePointerClick, title: 'New lead submits the form', meta: 'Webhook' },
  { icon: Bot, title: 'AI checks the treatment and intent', meta: 'LLM' },
  { icon: MessageSquareText, title: 'CRM record created, SMS reply sent', meta: 'CRM · Twilio' },
];

/**
 * A simplified view of the speed-to-lead workflow built for Harmony Med Spa.
 * Each step lights up once on page load (CSS only; skipped when reduced motion is on).
 */
export function WorkflowCard() {
  return (
    <figure className="w-full max-w-[22rem] rounded-2xl bg-paper p-4 shadow-[0_30px_60px_-30px_rgba(21,23,28,0.35)] ring-1 ring-line sm:p-5">
      <figcaption className="mb-4 flex items-center justify-between text-[0.8rem] text-slate">
        <span className="font-medium text-ink">Speed-to-lead workflow</span>
        <span>Harmony Med Spa</span>
      </figcaption>
      <ol className="relative">
        {steps.map(({ icon: Icon, title, meta }, i) => (
          <li key={title} className="relative flex gap-3 pb-5 last:pb-0">
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="flow-wire absolute left-[1.15rem] top-10 h-[calc(100%-2.5rem)] w-px overflow-hidden bg-line"
                style={{ animationDelay: `${0.6 + i * 0.7}s` }}
              />
            )}
            <span
              className="flow-node relative grid h-[2.3rem] w-[2.3rem] shrink-0 place-items-center rounded-xl bg-mist text-ink ring-1 ring-line"
              style={{ animationDelay: `${0.3 + i * 0.7}s` }}
            >
              <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              <span
                aria-hidden
                className="flow-check absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-signal text-white"
                style={{ animationDelay: `${0.5 + i * 0.7}s` }}
              >
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="text-[0.92rem] font-medium leading-snug">{title}</p>
              <p className="text-[0.78rem] text-slate">{meta}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-baseline justify-between rounded-xl bg-signal-wash px-3.5 py-2.5">
        <span className="text-[0.85rem] text-ink">First reply to the lead</span>
        <span className="font-display text-xl font-semibold text-signal">3 sec</span>
      </div>
    </figure>
  );
}
