import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Custom Arabic-inspired geometric octagram enclosed within an architectural arch.
 * Created specifically for this redesign concept without imitating an existing official logo.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M7 34V18C7 10.82 12.82 5 20 5C27.18 5 33 10.82 33 18V34"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <rect x="13.5" y="14.5" width="13" height="13" stroke="currentColor" strokeWidth="1.1" />
    <rect
      x="13.5"
      y="14.5"
      width="13"
      height="13"
      transform="rotate(45 20 21)"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <circle cx="20" cy="21" r="2" fill="currentColor" />
    <line x1="5" y1="34" x2="35" y2="34" stroke="currentColor" strokeWidth="1.25" />
  </svg>
);

export const GeometricDivider: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = '',
}) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className={`h-px flex-1 ${dark ? 'bg-[#C29A60]/30' : 'bg-[#302923]/12'}`} />
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C29A60]" fill="none">
      <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="1.2" />
      <rect
        x="6"
        y="6"
        width="12"
        height="12"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
    <div className={`h-px flex-1 ${dark ? 'bg-[#C29A60]/30' : 'bg-[#302923]/12'}`} />
  </div>
);

export const CulinaryPlateArtwork: React.FC<{
  title: string;
  subtitle?: string;
  variant?: 'olive' | 'sand';
}> = ({ title, subtitle = 'Charcoal & Spice Study', variant = 'olive' }) => {
  const isOlive = variant === 'olive';
  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center p-6 overflow-hidden select-none ${
        isOlive ? 'bg-[#34483A] text-[#F8F4EC]' : 'bg-[#E7D9C5] text-[#29201B]'
      }`}
    >
      <svg
        viewBox="0 0 200 200"
        className={`w-32 h-32 mb-3 ${
          isOlive ? 'text-[#C29A60]/45' : 'text-[#29201B]/20'
        }`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 4" />
        <rect x="52" y="52" width="96" height="96" stroke="currentColor" strokeWidth="0.8" />
        <rect
          x="52"
          y="52"
          width="96"
          height="96"
          transform="rotate(45 100 100)"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="100" cy="100" r="14" stroke="#C29A60" strokeWidth="1" />
      </svg>
      <span
        className={`text-[11px] tracking-[0.2em] uppercase mb-1 ${
          isOlive ? 'text-[#D4B27D]' : 'text-[#A65D42]'
        }`}
      >
        {subtitle}
      </span>
      <span className="font-serif text-xl text-center leading-snug max-w-[18ch]">
        {title}
      </span>
    </div>
  );
};
