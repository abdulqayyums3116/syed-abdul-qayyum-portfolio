'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { ProjectMedia } from '@/types/content';

/**
 * Shows an image, or a video that loads nothing until the visitor presses play.
 * (The old site autoplayed about 115 MB of video on one tab.)
 */
export function ProjectMediaPlayer({ media, priority }: { media: ProjectMedia; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (media.kind === 'image') {
    return (
      <figure>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-mist ring-1 ring-line">
          <Image src={media.src} alt={media.caption} fill priority={priority} sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top" />
        </div>
        <figcaption className="mt-3 text-sm text-slate">{media.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink ring-1 ring-line">
        {playing ? (
          <video
            ref={videoRef}
            className="h-full w-full bg-ink object-contain"
            src={media.src}
            poster={media.poster}
            controls
            autoPlay
            playsInline
            preload="none"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play video: ${media.caption}`}
          >
            {media.poster && (
              <Image src={media.poster} alt="" fill priority={priority} sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top" />
            )}
            <span className="absolute inset-0 bg-ink/10 transition-colors group-hover:bg-ink/20" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-slate">{media.caption}</figcaption>
    </figure>
  );
}
