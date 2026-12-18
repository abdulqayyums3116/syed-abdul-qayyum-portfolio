import Image from 'next/image';
import type { ProjectMedia } from '@/types/content';
import { AutoplayVideo } from '@/components/ui/AutoplayVideo';

/**
 * Media inside a browser-window frame. Videos autoplay muted while on screen,
 * with controls so visitors can pause, unmute or go full screen.
 */
export function ProjectMediaPlayer({ media, priority }: { media: ProjectMedia; priority?: boolean }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[1.75rem] bg-paper shadow-lift ring-1 ring-line">
        <div className="flex items-center gap-2 border-b border-line bg-mist/70 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose/80" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-sun/80" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-signal/80" aria-hidden />
          <span className="ml-3 truncate rounded-full bg-paper px-3 py-0.5 text-xs text-slate ring-1 ring-line">{media.caption}</span>
        </div>
        <div className={media.kind === 'video' ? 'relative aspect-video bg-ink' : 'relative aspect-[16/10] bg-mist'}>
          {media.kind === 'video' ? (
            <AutoplayVideo src={media.src} poster={media.poster} playbackRate={media.playbackRate} label={media.caption} controls className="object-contain" />
          ) : (
            <Image src={media.src} alt={media.caption} fill priority={priority} sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover object-top" />
          )}
        </div>
      </div>
    </figure>
  );
}
