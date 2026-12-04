interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  number,
  label,
  title,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-olive)]">
          {number} — {label}
        </span>
        <span
          className="h-px w-10 bg-[var(--border-strong)]"
          aria-hidden="true"
        />
      </div>
      <h2 className="font-[family-name:var(--font-manrope)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[var(--ink-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
