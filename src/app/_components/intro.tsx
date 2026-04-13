type Props = {
  blogName: string;
  blogDescription: string;
};

export function Intro({ blogName, blogDescription }: Props) {
  return (
    <section className="flex-col md:flex-row flex items-center md:justify-between mt-16 mb-16 md:mb-12">
      <div className="md:pr-8">
        <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--color-accent)" }}>
          Insurance Insights &amp; Guidance
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight" style={{ color: "var(--color-primary)", fontFamily: "var(--font-heading)" }}>
          {blogName}
        </h1>
      </div>
      <h4 className="text-center md:text-left text-lg mt-5 md:pl-8 max-w-md" style={{ color: "var(--color-text-secondary)" }}>
        {blogDescription}
      </h4>
    </section>
  );
}
