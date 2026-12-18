import type { SkillGroup } from '@/types/content';
import { TagList } from '@/components/ui/Tag';

export function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {groups.map((g) => (
        <div key={g.name} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
          <dt className="font-display text-lg font-semibold">{g.name}</dt>
          <dd>
            <TagList items={g.skills} tone="paper" />
          </dd>
        </div>
      ))}
    </dl>
  );
}
