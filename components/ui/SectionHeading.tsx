type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Consistent section header used across the page: mono eyebrow tag + display title. */
export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <span className="font-mono text-xs tracking-[0.2em] text-cyan uppercase">
        // {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-muted leading-relaxed">{description}</p>
      )}
    </div>
  );
}
