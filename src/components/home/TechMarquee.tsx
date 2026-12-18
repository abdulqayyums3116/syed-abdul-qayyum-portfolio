const row1 = [
  ['react', 'React'], ['nextjs', 'Next.js'], ['typescript', 'TypeScript'], ['javascript', 'JavaScript'], ['tailwind', 'Tailwind CSS'],
  ['html', 'HTML5'], ['css', 'CSS3'], ['vite', 'Vite'], ['figma', 'Figma'], ['adobe-xd', 'Adobe XD'],
];
const row2 = [
  ['n8n-mark', 'n8n'], ['make-mark', 'Make.com'], ['python-mark', 'Python'], ['django', 'Django'], ['nodejs-mark', 'Node.js'],
  ['postgresql', 'PostgreSQL'], ['git', 'Git'], ['github', 'GitHub'], ['vercel', 'Vercel'], ['aws', 'AWS'],
];

function Row({ items, reverse, dur }: { items: string[][]; reverse?: boolean; dur: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee marquee-mask overflow-hidden">
      <ul
        className="marquee-track flex w-max gap-4 py-2"
        style={{ '--dur': dur, animationDirection: reverse ? 'reverse' : undefined } as React.CSSProperties}
      >
        {doubled.map(([file, name], i) => (
          <li
            key={`${file}-${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center gap-3 rounded-2xl bg-paper px-5 py-3 shadow-soft ring-1 ring-line/80 transition-transform hover:-translate-y-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/${file}.webp`} alt="" className="h-7 w-7 object-contain" loading="lazy" />
            <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold text-ink">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of the tools Abdul works with, sliding in opposite directions. Pauses on hover. */
export function TechMarquee() {
  return (
    <section aria-label="Tools I work with" className="relative border-y border-line/70 bg-paper/60 py-8">
      <div className="space-y-3">
        <Row items={row1} dur="48s" />
        <Row items={row2} dur="52s" reverse />
      </div>
    </section>
  );
}
