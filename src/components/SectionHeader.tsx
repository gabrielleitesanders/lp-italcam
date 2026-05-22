interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  invert?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  invert = false,
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = invert ? 'text-white' : 'text-italcam-ink';
  const subtitleColor = invert ? 'text-white/80' : 'text-italcam-ink/70';
  const eyebrowColor = invert ? 'text-white/90' : 'text-italcam-blue';

  return (
    <div className={`${alignClass} max-w-3xl`}>
      {eyebrow && (
        <span
          className={`inline-block uppercase tracking-[0.2em] text-xs font-semibold mb-4 ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-lg leading-relaxed ${subtitleColor}`}>{subtitle}</p>
      )}
    </div>
  );
}
