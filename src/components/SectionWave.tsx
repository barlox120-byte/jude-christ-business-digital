interface SectionWaveProps {
  position: 'top' | 'bottom';
  fill: string;
  variant?: 'gentle' | 'arch';
  className?: string;
}

export function SectionWave({
  position,
  fill,
  variant = 'gentle',
  className = '',
}: SectionWaveProps) {
  const isTop = position === 'top';

  const pathD =
    variant === 'arch'
      ? isTop
        ? 'M0,0 L1440,0 L1440,38 Q720,76 0,38 Z'
        : 'M0,72 L1440,72 L1440,36 Q720,-4 0,36 Z'
      : isTop
        ? 'M0,0 L1440,0 L1440,26 C1120,72 820,4 520,38 C300,62 120,30 0,44 Z'
        : 'M0,72 L1440,72 L1440,28 C1220,56 980,6 680,34 C400,60 180,22 0,46 Z';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-x-0 z-10 overflow-hidden leading-none ${
        isTop ? '-top-px' : '-bottom-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block w-full h-[38px] sm:h-[52px] lg:h-[64px]"
      >
        <path d={pathD} fill={fill} />
      </svg>
    </div>
  );
}
