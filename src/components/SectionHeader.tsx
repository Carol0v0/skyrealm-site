interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionHeader = ({ eyebrow, title, subtitle, align = "left" }: SectionHeaderProps) => (
  <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
    {eyebrow && (
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
        {eyebrow}
      </p>
    )}
    <h1 className="text-3xl font-black leading-tight text-sky-950 md:text-5xl">{title}</h1>
    {subtitle && <p className="mt-4 text-base leading-8 text-sky-900/75 md:text-lg">{subtitle}</p>}
  </div>
);

export default SectionHeader;
