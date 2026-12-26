import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface MashiLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

export const MashiLogo: React.FC<MashiLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  compact = false,
  className = '',
}) => {
  const { locale } = useLanguage();
  const isLightInk = variant === 'light';
  const ink = isLightInk ? '#F7EEEE' : '#532E3A';
  const muted = isLightInk ? '#C2AEB4' : '#78666D';
  const rose = isLightInk ? '#D18B91' : '#C77C82';
  const accentText = isLightInk ? '#E8C4C5' : '#532E3A';

  return (
    <div className={`group inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="2"
          fill={isLightInk ? 'rgba(209, 139, 145, 0.10)' : 'rgba(83, 46, 58, 0.05)'}
          stroke={rose}
          strokeWidth="1.4"
        />
        <path
          d="M10 34V22L19 14L24 18.5L31 12L38 19V34"
          stroke={ink}
          strokeWidth="1.85"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M19 34V24.5H29V34" stroke={rose} strokeWidth="1.75" />
        <line x1="8" y1="34" x2="40" y2="34" stroke={rose} strokeWidth="1.35" />
      </svg>

      <div className="flex flex-col leading-none">
        {locale === 'ar' ? (
          <>
            <span
              className="font-display font-semibold tracking-normal transition-colors duration-300"
              style={{ color: ink, fontSize: compact ? '1.2rem' : '1.4rem', lineHeight: 1.2 }}
            >
              ماشي
            </span>
            <span className="mt-1 text-[10px] font-medium transition-colors" style={{ color: muted }}>
              للتسويق العقاري
            </span>
          </>
        ) : (
          <>
            <span
              className="font-display font-semibold tracking-[0.22em] uppercase transition-colors duration-300"
              style={{ color: ink, fontSize: compact ? '1.15rem' : '1.38rem', lineHeight: 1.05 }}
            >
              MASHI
            </span>
            <span
              className="mt-0.5 text-[9.5px] font-medium tracking-[0.22em] uppercase"
              style={{ color: muted }}
            >
              REAL ESTATE
            </span>
          </>
        )}

        {showTagline && (
          <span className="mt-1.5 text-[10.5px] font-medium" style={{ color: accentText }}>
            {locale === 'ar' ? 'نسوّق · نطور · نحقق قيمة' : 'Market · Develop · Create Value'}
          </span>
        )}
      </div>
    </div>
  );
};
