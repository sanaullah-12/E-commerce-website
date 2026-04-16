interface SectionHeadingProps {
  title: string;
  description?: string;
}

export const SectionHeading = ({ title, description }: SectionHeadingProps) => {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">{title}</h2>
      {description ? <p className="text-sm text-[var(--color-text-muted)] sm:text-base">{description}</p> : null}
    </div>
  );
};
