interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  headingId?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  headingId,
}: SectionHeadingProps) {
  const alignmentClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignmentClasses}`}>
      {kicker && (
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-starlight-gold mb-3">
          {kicker}
        </p>
      )}
      <h2
        id={headingId}
        className="font-serif text-3xl sm:text-4xl lg:text-[2.625rem] font-medium leading-[1.15] tracking-tight text-warm-cream"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-moonlight-mist">
          {description}
        </p>
      )}
    </div>
  );
}
