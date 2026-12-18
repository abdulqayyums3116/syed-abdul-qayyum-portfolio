type Props = {
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
};

/** Opening block for every page except home. */
export function PageHeader({ title, intro, children }: Props) {
  return (
    <div className="border-b border-line bg-paper">
      <div className="container pb-12 pt-14 sm:pb-16 sm:pt-20">
        <h1 className="max-w-3xl text-display-lg font-semibold">{title}</h1>
        {intro && <div className="mt-5 max-w-2xl text-lg text-slate">{intro}</div>}
        {children}
      </div>
    </div>
  );
}
