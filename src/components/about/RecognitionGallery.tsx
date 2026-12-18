'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Recognition } from '@/types/content';

/** Certificate thumbnails that open full size in a native dialog (keyboard and Esc work out of the box). */
export function RecognitionGallery({ items }: { items: Recognition[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Recognition | null>(null);

  const open = (item: Recognition) => {
    setActive(item);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title}>
            <button type="button" onClick={() => open(item)} className="card group block h-full w-full overflow-hidden text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <span className="relative block aspect-[4/3] overflow-hidden bg-mist">
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </span>
              <span className="mx-5 mt-4 inline-flex rounded-full bg-cobalt-wash px-2.5 py-0.5 text-[0.75rem] font-semibold text-cobalt">
                {item.kind}
                {item.date && ` · ${item.date}`}
              </span>
              <span className="mx-5 mt-2 block font-display font-bold leading-snug group-hover:text-cobalt">{item.title}</span>
              <span className="mx-5 mb-5 mt-1 block text-[0.9rem] text-slate">{item.issuer}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="w-[min(64rem,calc(100vw-2rem))] max-w-none rounded-3xl bg-paper p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
        aria-label={active?.title}
      >
        {active && (
          <div className="p-3 sm:p-4">
            <div className="flex items-start justify-between gap-4 px-1 pb-3">
              <div>
                <p className="font-medium">{active.title}</p>
                <p className="text-sm text-slate">{active.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-line"
              >
                <X className="h-5 w-5" aria-hidden />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="relative aspect-[1400/980] w-full overflow-hidden rounded-xl bg-mist">
              <Image src={active.image} alt={`${active.title} certificate`} fill sizes="64rem" className="object-contain" />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
