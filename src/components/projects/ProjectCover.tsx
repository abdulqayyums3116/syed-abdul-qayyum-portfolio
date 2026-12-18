import Image from 'next/image';
import type { Project } from '@/types/content';
import { cn } from '@/lib/cn';
import { AutoplayVideo } from '@/components/ui/AutoplayVideo';

/** Card media: an autoplaying muted video when the project has one, otherwise its screenshot. */
export function ProjectCover({ project, priority, className }: { project: Project; priority?: boolean; className?: string }) {
  const first = project.media[0];
  return (
    <div className={cn('relative aspect-[16/10] overflow-hidden bg-mist', className)}>
      {first.kind === 'video' ? (
        <AutoplayVideo
          src={first.src}
          poster={first.poster}
          playbackRate={first.playbackRate}
          label={first.caption}
          className="object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <Image
          src={first.src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      )}
    </div>
  );
}
