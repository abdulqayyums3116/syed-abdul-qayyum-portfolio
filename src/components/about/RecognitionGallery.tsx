'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useRotator } from '@/hooks/useRotator';
import { Maximize2, X } from 'lucide-react';
import type { Recognition } from '@/types/content';

const kindTone: Record<Recognition['kind'], string> = {
  Achievement: 'bg-sun-wash text-amber-700',
  Leadership: 'bg-violet-wash text-violet',
  Participation: 'bg-cobalt-wash text-cobalt',
  Appreciation: 'bg-signal-wash text-emerald-700',
};

/**
 * Certificates one at a time: a large framed print on the left and the full list on the right.
 * Like the services showcase on Home it moves on by itself every 6 seconds (a JS timer, so reduced motion and hover
 * don't stop it), and a click on any row jumps to that certificate. Selecting the print opens it full size.
 */
export function RecognitionGallery({ items }: { items: Recognition[] }) {
  const [zoom, setZoom] = useState<Recognition | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const n = items.length;
  const { ref, active, round, select: setActive, paused } = useRotator<HTMLDivElement>(n);
  const on = (i: number) => (i === active ? '' : undefined);

  const open = (item: Recognition) => {
    setZoom(item);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div ref={ref} data-eco data-paused={paused ? '' : undefined} className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="relative mx-auto w-full min-w-0 max-w-lg">
          <div aria-hidden className="absolute -inset-2 rounded-[2.5rem] sm:-inset-4 bg-gradient-to-br from-cobalt/15 via-violet/10 to-sun/15 blur-2xl" />
          <div className="relative grid">
            {items.map((item, i) => (
              <figure key={item.title} data-eco-panel data-eco-i={i} data-on={on(i)} className="eco-panel [grid-area:1/1]">
                <button
                  type="button"
                  onClick={() => open(item)}
                  className="cert-stage group block w-full overflow-hidden rounded-[2rem] bg-paper shadow-lift ring-1 ring-line"
                >
                  <span className="relative block aspect-square w-full">
                    <Image
                      src={item.image}
                      alt={`${item.title} certificate`}
                      fill
                      sizes="(min-width: 1024px) 600px, 92vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                    Full size
                  </span>
                </button>
                <span aria-hidden className="mt-4 block h-1 overflow-hidden rounded-full bg-line">
                  <span key={round} className="eco-progress block h-full origin-left rounded-full bg-brand" />
                </span>
              </figure>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-slate">
            <span className="text-3xl font-bold text-ink">{n}</span> certificates from universities, colleges and events
          </p>
          <ul className="mt-5 space-y-2.5">
            {items.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  data-eco-tab
                  data-eco-i={i}
                  data-on={on(i)}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className="cert-thumb group flex w-full items-center gap-4 rounded-2xl bg-paper p-3 text-left ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <span className="cert-thumb-img relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-mist sm:h-16 sm:w-16">
                    <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ${kindTone[item.kind]}`}>
                      {item.kind}
                      {item.date && `, ${item.date}`}
                    </span>
                    <span className="mt-1 block font-display text-[0.98rem] font-bold leading-snug">{item.title}</span>
                    <span className="cert-thumb-sub block truncate text-[0.82rem] text-slate">{item.issuer}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setZoom(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="w-[min(56rem,calc(100vw-2rem))] max-w-none rounded-3xl bg-paper p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
        aria-label={zoom?.title}
      >
        {zoom && (
          <div className="p-3 sm:p-4">
            <div className="flex items-start justify-between gap-4 px-1 pb-3">
              <div>
                <p className="font-medium">{zoom.title}</p>
                <p className="text-sm text-slate">{zoom.issuer}</p>
              </div>
              <button type="button" onClick={() => dialogRef.current?.close()} className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-line">
                <X className="h-5 w-5" aria-hidden />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-mist">
              <Image src={zoom.image} alt={`${zoom.title} certificate`} fill sizes="56rem" className="object-contain" />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
