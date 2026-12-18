import Image from 'next/image';
import { Play } from 'lucide-react';
import type { Project } from '@/types/content';
import { cn } from '@/lib/cn';

/** Static cover for cards: the first image, or the poster of the first video. */
export function ProjectCover({ project, priority, className }: { project: Project; priority?: boolean; className?: string }) {
  const first = project.media[0];
  const src = first.kind === 'video' ? first.poster! : first.src;
  return (
    <div className={cn('relative aspect-[16/10] overflow-hidden rounded-xl bg-mist ring-1 ring-line', className)}>
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
      {first.kind === 'video' && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-2.5 py-1 text-[0.75rem] font-medium text-ink shadow-sm">
          <Play className="h-3 w-3 fill-current" aria-hidden />
          Video walkthrough
        </span>
      )}
    </div>
  );
}
