const clients = ['Harmony Med Spa', 'ENERGYbits', 'Concordia College', 'TriState Auto Sales', 'Modern Law', 'Signal'];

export function ClientStrip() {
  return (
    <section aria-labelledby="clients" className="border-y border-line bg-mist">
      <div className="container flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
        <h2 id="clients" className="shrink-0 font-sans text-[0.9rem] font-medium text-slate">
          Systems I&apos;ve built run at
        </h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {clients.map((c) => (
            <li key={c} className="font-display text-lg font-medium text-ink/80">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
