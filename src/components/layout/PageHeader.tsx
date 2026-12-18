type Props = {
  title: React.ReactNode;
  kicker?: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
};

/** Opening block for every page except home: big title over drifting colour. */
export function PageHeader({ title, kicker, intro, children }: Props) {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-48 h-[28rem] w-[28rem] rounded-full bg-cobalt/20 blur-[100px] animate-drift" />
        <div className="absolute right-[-8rem] top-[-6rem] h-[24rem] w-[24rem] rounded-full bg-violet/20 blur-[100px] animate-drift [animation-delay:-7s]" />
        <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
      </div>
      <div className="container pb-14 pt-14 sm:pb-16 sm:pt-20">
        {kicker && (
          <p className="rise mb-5 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3.5 py-1.5 text-sm font-semibold text-cobalt shadow-soft ring-1 ring-line">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt animate-pulse-ring" aria-hidden />
            {kicker}
          </p>
        )}
        <h1 className="rise max-w-4xl text-display-xl font-bold" style={{ '--d': '80ms' } as React.CSSProperties}>
          {title}
        </h1>
        {intro && (
          <div className="rise mt-6 max-w-2xl text-lg text-slate sm:text-xl" style={{ '--d': '160ms' } as React.CSSProperties}>
            {intro}
          </div>
        )}
        {children && (
          <div className="rise" style={{ '--d': '240ms' } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
