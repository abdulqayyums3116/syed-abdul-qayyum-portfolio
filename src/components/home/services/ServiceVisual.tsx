import type { CSSProperties } from 'react';
import { Bot, Check, Database, FileText, Inbox } from 'lucide-react';
import type { HubService, ServiceId } from '@/content/services';
import { serviceLook } from './look';

const sd = (ms: number) => ({ '--sd': `${ms}ms` }) as CSSProperties;

/** A small live picture of each service's result. Decorative: the numbers it shows are also in the card's text. */
export function ServiceVisual({ service }: { service: HubService }) {
  const L = serviceLook[service.id];
  const Visual = visuals[service.id];
  return (
    <div aria-hidden className={`relative mt-6 flex flex-1 flex-col justify-center overflow-hidden rounded-2xl ${L.wash} p-4 ring-1 ${L.ring} sm:p-5`}>
      <Visual service={service} />
    </div>
  );
}

const visuals: Record<ServiceId, (p: { service: HubService }) => React.ReactElement> = {
  automation: Automation,
  ai: Ai,
  web: Web,
  growth: Growth,
  design: Design,
  leadership: Leadership,
};

/** A lead arrives, gets a reply in 3 seconds, lands in the CRM, then 14 days of follow-ups run. */
function Automation() {
  const steps = [
    { icon: Inbox, text: 'New enquiry arrives', meta: '0:00', cls: 'svc-s1' },
    { icon: Bot, text: 'Reply sent, SMS + email', meta: '0:03', cls: 'svc-s2', hot: true },
    { icon: Database, text: 'Saved in the CRM', meta: '0:03', cls: 'svc-s3' },
  ];
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-[minmax(0,1fr)] gap-2">
      {steps.map((s) => (
        <div key={s.text} className={`${s.cls} flex items-center gap-3 rounded-xl bg-paper px-3 py-2 shadow-soft ring-1 ring-violet/10`}>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-wash text-violet">
            <s.icon className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1 truncate text-[0.82rem] font-semibold text-ink">{s.text}</span>
          <span className={`rounded-full px-2 py-0.5 font-display text-xs font-bold ${s.hot ? 'bg-violet text-white' : 'text-slate'}`}>{s.meta}</span>
        </div>
      ))}
      <div className="mt-2 rounded-xl bg-paper/80 px-3 pb-3 pt-2.5 ring-1 ring-violet/10">
        <p className="text-[0.72rem] font-semibold text-slate">Follow-ups</p>
        <div className="relative mt-2.5 flex items-center justify-between">
          <span className="absolute inset-x-3 top-1/2 h-1 -translate-y-1/2 rounded-full bg-violet/10" />
          <span className="svc-track absolute inset-x-3 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet to-fuchsia-500" />
          {[1, 3, 7, 14].map((d, k) => (
            <span
              key={d}
              className="svc-day relative grid h-7 min-w-[2.6rem] place-items-center rounded-full px-2 text-[0.68rem] font-bold ring-1 ring-violet/20"
              style={{ animationDelay: `${k * 0.45}s` }}
            >
              Day {d}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** CVs scored and ranked, with the top five shortlisted. */
function Ai() {
  const rows = [92, 86, 81, 77, 72, 58, 44];
  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between text-[0.72rem] font-semibold text-slate">
        <span>CVs scored by AI</span>
        <span className="rounded-full bg-signal px-2 py-0.5 text-white">Top 5 shortlisted</span>
      </div>
      <ol className="relative grid gap-1.5">
        <span className="svc-scan pointer-events-none absolute inset-x-0 z-10 h-6 -translate-y-1/2 bg-gradient-to-b from-transparent via-signal/25 to-transparent" />
        {rows.map((w, k) => {
          const top = k < 5;
          return (
            <li key={k} className={`flex items-center gap-2.5 rounded-lg px-2 py-1 ${top ? 'bg-paper ring-1 ring-signal/15' : 'opacity-50'}`}>
              <FileText className={`h-3.5 w-3.5 shrink-0 ${top ? 'text-emerald-600' : 'text-slate-soft'}`} />
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist">
                <span className={`svc-bar block h-full rounded-full ${top ? 'bg-gradient-to-r from-signal to-teal-400' : 'bg-slate-soft/60'}`} style={{ width: `${w}%`, ...sd(k * 70) }} />
              </span>
              <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${top ? 'bg-signal text-white' : 'bg-transparent'}`}>
                {top && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** One system on web and mobile, used by seven roles. */
function Web() {
  const roles = ['Admin', 'Admissions', 'Accounts', 'Academics', 'Teacher', 'Student', 'Parent'];
  const cols = [40, 65, 52, 80, 62, 92];
  return (
    <div>
      <div className="relative flex items-end gap-3">
        <div className="cap-layer flex-1 overflow-hidden rounded-xl bg-paper shadow-soft ring-1 ring-cobalt/10">
          <div className="flex gap-1 border-b border-line px-2.5 py-1.5">
            <i className="h-1.5 w-1.5 rounded-full bg-rose/70" />
            <i className="h-1.5 w-1.5 rounded-full bg-sun/70" />
            <i className="h-1.5 w-1.5 rounded-full bg-signal/70" />
          </div>
          <div className="flex gap-2 p-2.5">
            <div className="grid w-1/4 content-start gap-1.5">
              <i className="h-1.5 rounded bg-cobalt/70" />
              <i className="h-1.5 rounded bg-line" />
              <i className="h-1.5 rounded bg-line" />
              <i className="h-1.5 rounded bg-line" />
            </div>
            <div className="flex h-16 flex-1 items-end gap-1.5 rounded-md bg-snow px-1.5 pb-1">
              {cols.map((h, k) => (
                <i key={k} className="svc-col flex-1 rounded-t bg-gradient-to-t from-cobalt to-sky-400" style={{ height: `${h}%`, ...sd(k * 80) }} />
              ))}
            </div>
          </div>
        </div>
        <div className="cap-layer w-14 shrink-0 overflow-hidden rounded-xl bg-paper p-1.5 shadow-soft ring-1 ring-cobalt/10" style={{ animationDelay: '0.6s' }}>
          <i className="mx-auto block h-1 w-5 rounded-full bg-line" />
          <div className="mt-1.5 grid gap-1">
            <i className="h-5 rounded bg-gradient-to-br from-cobalt to-sky-400" />
            <i className="h-1.5 rounded bg-line" />
            <i className="h-1.5 w-2/3 rounded bg-line" />
            <i className="h-1.5 rounded bg-line" />
          </div>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {roles.map((r, k) => (
          <li key={r} className="svc-chip rounded-full bg-paper px-2.5 py-0.5 text-[0.72rem] font-semibold text-ink-soft ring-1 ring-cobalt/15" style={sd(k * 70)}>
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Twenty-one squares for twenty-one published articles, and the four AI assistants that are tracked. */
function Growth() {
  return (
    <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="mb-2 text-[0.72rem] font-semibold text-slate">Articles published, one square each</p>
        <div className="grid max-w-[19rem] grid-cols-7 gap-1.5">
          {Array.from({ length: 21 }, (_, i) => (
            <i key={i} className="svc-sq aspect-square rounded-md ring-1 ring-sun/30" style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-[0.72rem] font-semibold text-slate">Brand tracked in</p>
        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-1">
          {['ChatGPT', 'Perplexity', 'Gemini', 'Claude'].map((a, k) => (
            <li key={a} className="svc-chip flex items-center gap-2 rounded-lg bg-paper px-2.5 py-1 text-[0.78rem] font-semibold text-ink ring-1 ring-sun/20" style={sd(k * 90)}>
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="svc-ping absolute inset-0 rounded-full bg-sun" style={{ animationDelay: `${k * 0.4}s` }} />
                <span className="relative h-2 w-2 rounded-full bg-sun" />
              </span>
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The four products, as small screens. */
function Design() {
  const items = [
    { name: 'Rewards app', g: 'from-violet to-fuchsia-500', phone: true },
    { name: 'Therapy platform', g: 'from-cobalt to-aqua', phone: false },
    { name: 'Student loans', g: 'from-signal to-teal-400', phone: true },
    { name: 'Elevators site', g: 'from-rose to-orange-400', phone: false },
  ];
  return (
    <ul className="grid grid-cols-4 items-end gap-2.5">
      {items.map((it, k) => (
        <li key={it.name} className="text-center">
          <div
            className={`cap-layer mx-auto overflow-hidden rounded-lg bg-paper p-1.5 shadow-soft ring-1 ring-rose/10 ${it.phone ? 'w-3/4' : 'w-full'}`}
            style={{ animationDelay: `${k * 0.4}s` }}
          >
            <i className={`block rounded bg-gradient-to-br ${it.g} ${it.phone ? 'h-10' : 'h-7'}`} />
            <i className="mt-1 block h-1 rounded bg-line" />
            <i className="mt-1 block h-1 w-2/3 rounded bg-line" />
            {it.phone && <i className="mt-1 block h-1 w-1/2 rounded bg-line" />}
          </div>
          <span className="mt-2 block text-[0.66rem] font-semibold leading-tight text-ink-soft sm:text-[0.72rem]">{it.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** Months in each role, from the experience timeline. */
function Leadership({ service }: { service: HubService }) {
  const bars = service.bars ?? [];
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <div>
      <p className="mb-2.5 text-[0.72rem] font-semibold text-slate">Months in each role</p>
      <ul className="grid gap-2">
        {bars.map((b, k) => (
          <li key={b.label} className="grid grid-cols-[minmax(0,9.5rem)_1fr_1.5rem] items-center gap-3 sm:grid-cols-[minmax(0,13rem)_1fr_2rem]">
            <span className="truncate text-[0.78rem] font-medium text-ink-soft">{b.label}</span>
            <span className="h-2 overflow-hidden rounded-full bg-paper ring-1 ring-line">
              <span className="svc-bar block h-full rounded-full bg-gradient-to-r from-ink-soft to-slate" style={{ width: `${(b.value / max) * 100}%`, ...sd(k * 90) }} />
            </span>
            <span className="text-right font-display text-sm font-bold text-ink">{b.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
