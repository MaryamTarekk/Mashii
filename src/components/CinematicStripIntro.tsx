import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HERO_SLIDES, PROPERTIES } from '../data/mashiData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

interface CinematicStripIntroProps {
  active: boolean;
  onComplete: (selectedSlideIdx: number) => void;
}

/**
 * Madinet Masr-inspired 5-column vertical filmstrip intro rendered directly
 * into document.body via createPortal (immune to <main> transform containing blocks
 * and strictly above the fixed <header> at z-[9999]).
 */
export const CinematicStripIntro: React.FC<CinematicStripIntroProps> = ({
  active,
  onComplete,
}) => {
  const { t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';
  const [phase, setPhase] = useState<'scrolling' | 'expanding' | 'fading' | 'done'>('scrolling');
  const [chosenSlideIdx, setChosenSlideIdx] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!active) return;

    clearTimers();
    setPhase('scrolling');
    setChosenSlideIdx(0);
    document.body.style.overflow = 'hidden';

    const tExpand = window.setTimeout(() => setPhase('expanding'), 1450);
    const tFade = window.setTimeout(() => {
      setPhase('fading');
      document.body.style.overflow = '';
    }, 2350);
    const tDone = window.setTimeout(() => {
      setPhase('done');
      onComplete(0);
    }, 2850);

    timersRef.current = [tExpand, tFade, tDone];

    return () => {
      clearTimers();
      document.body.style.overflow = '';
    };
  }, [active, onComplete]);

  if (!active || phase === 'done' || typeof document === 'undefined') return null;

  const chosenSlide = HERO_SLIDES[chosenSlideIdx] ?? HERO_SLIDES[0];

  const handleSelectStrip = (slideIdx: number) => {
    if (phase !== 'scrolling') return;
    clearTimers();
    setChosenSlideIdx(slideIdx);
    setPhase('expanding');
    const tFade = window.setTimeout(() => {
      setPhase('fading');
      document.body.style.overflow = '';
    }, 880);
    const tDone = window.setTimeout(() => {
      setPhase('done');
      onComplete(slideIdx);
    }, 1350);
    timersRef.current = [tFade, tDone];
  };

  const handleSkip = () => {
    clearTimers();
    document.body.style.overflow = '';
    setPhase('done');
    onComplete(chosenSlideIdx);
  };

  const strips = [
    {
      id: 'col-0',
      slideIdx: 1,
      animClass: 'animate-strip-down',
      mobileHidden: true,
      images: [
        PROPERTIES[4].mainImage,
        HERO_SLIDES[1].image,
        PROPERTIES[3].mainImage,
      ],
    },
    {
      id: 'col-1',
      slideIdx: 2,
      animClass: 'animate-strip-up',
      mobileHidden: false,
      images: [
        PROPERTIES[1].mainImage,
        HERO_SLIDES[2].image,
        PROPERTIES[5].mainImage,
      ],
    },
    {
      id: 'col-center',
      slideIdx: 0,
      isCenter: true,
      animClass: 'animate-strip-center',
      mobileHidden: false,
      images: [
        HERO_SLIDES[0].image,
        PROPERTIES[2].mainImage,
        HERO_SLIDES[1].image,
      ],
    },
    {
      id: 'col-3',
      slideIdx: 1,
      animClass: 'animate-strip-down',
      mobileHidden: false,
      images: [
        PROPERTIES[6].mainImage,
        HERO_SLIDES[1].image,
        PROPERTIES[0].mainImage,
      ],
    },
    {
      id: 'col-4',
      slideIdx: 2,
      animClass: 'animate-strip-up',
      mobileHidden: true,
      images: [
        PROPERTIES[2].mainImage,
        HERO_SLIDES[2].image,
        PROPERTIES[4].mainImage,
      ],
    },
  ];

  const isExpanded = phase === 'expanding' || phase === 'fading';

  const overlay = (
    <div
      aria-label={t('مقدمة ماشي السينمائية', 'Mashi Cinematic Intro')}
      className={`fixed inset-0 z-[9999] h-screen w-screen overflow-hidden transition-opacity duration-500 ease-out ${
        isDark ? 'bg-[#21191E]' : 'bg-[#F4E9E8]'
      } ${phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* Top Minimal Brand Signature & Skip Control */}
      <div
        className={`absolute inset-x-0 top-6 z-30 flex items-center justify-between px-6 sm:px-10 transition-opacity duration-400 ${
          isExpanded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--accent)]">
            {t('ماشي للتسويق العقاري · الرياض', 'MASHI REAL ESTATE · RIYADH')}
          </span>
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className="rounded-[4px] border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--primary)] transition-colors cursor-pointer"
        >
          {t('تخطي', 'Skip')}
        </button>
      </div>

      {/* 5-Column Vertical Filmstrip Stage */}
      <div className="flex h-screen w-screen items-center justify-center px-3 sm:px-6 lg:px-8">
        <div
          className={`grid h-[74vh] w-full max-w-[1480px] grid-cols-3 md:grid-cols-5 gap-3 sm:gap-5 lg:gap-6 transition-all duration-700 ease-out ${
            isExpanded ? 'scale-[1.05] opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          {strips.map((strip) => (
            <button
              key={strip.id}
              type="button"
              onClick={() => handleSelectStrip(strip.slideIdx)}
              aria-label={t('اختيار هذا المشهد', 'Select this view')}
              className={`group relative h-full overflow-hidden rounded-[2px] bg-[var(--surface)] text-start cursor-pointer ${
                strip.mobileHidden ? 'hidden md:block' : 'block'
              } ${
                strip.isCenter
                  ? 'ring-2 ring-[var(--primary)] shadow-[0_24px_55px_-22px_rgba(48,37,42,0.4)] z-10'
                  : ''
              }`}
            >
              <div className={`flex flex-col gap-3 w-full ${strip.animClass}`}>
                {strip.images.map((src, i) => (
                  <div
                    key={`${strip.id}-${i}`}
                    className="h-[74vh] w-full shrink-0 overflow-hidden"
                  >
                    <img
                      src={src}
                      alt=""
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>

              {/* Calm Editorial Veil on Side Strips */}
              {!strip.isCenter && (
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isDark
                      ? 'bg-[#21191E]/62 group-hover:bg-[#21191E]/25'
                      : 'bg-[#F4E9E8]/62 group-hover:bg-[#F4E9E8]/25'
                  }`}
                />
              )}

              {strip.isCenter && (
                <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
                  <span className="rounded-[4px] bg-[#532E3A]/90 border border-[#E8C4C5]/40 px-4 py-1.5 text-[11px] font-semibold text-[#F7EEEE] backdrop-blur-xs">
                    {t('جارٍ فتح العرض…', 'Opening Experience…')}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Expanding Center Portal Layer */}
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        style={{
          opacity: isExpanded ? 1 : 0,
          clipPath: isExpanded
            ? 'inset(0% 0% 0% 0% round 0px)'
            : 'inset(13% 40% 13% 40% round 2px)',
          transition:
            'clip-path 900ms cubic-bezier(0.76, 0, 0.24, 1), opacity 220ms ease-out',
        }}
      >
        <img
          src={chosenSlide.image}
          alt={t(chosenSlide.titleAr, chosenSlide.titleEn)}
          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out"
          style={{ transform: isExpanded ? 'scale(1)' : 'scale(1.12)' }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#21191E]/75 via-[#21191E]/40 to-[#21191E]/85 transition-opacity duration-700"
          style={{ opacity: isExpanded ? 1 : 0 }}
        />
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
};
