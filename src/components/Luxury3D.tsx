import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ResolvedTheme, useTheme } from '../context/ThemeContext';
import { MashiLogo } from './MashiLogo';
import {
  ABOUT_CONTENT,
  BLOG_ARTICLES,
  BUILDINGS,
  DISTRICTS,
  HERO_SLIDES,
  PROPERTIES,
  formatClassification,
  formatPrice,
} from '../data/mashiData';

/* ============================================================================
   1. EDITORIAL SECTION WRAPPER (Respects Light / Dark / System consistently)
============================================================================ */
interface ScrollThemeZoneProps {
  theme?: ResolvedTheme;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const ScrollThemeZone: React.FC<ScrollThemeZoneProps> = ({
  children,
  className = '',
  id,
}) => {
  return (
    <div id={id} className={`theme-surface ${className}`}>
      {children}
    </div>
  );
};

/* ============================================================================
   2. SUBTLE EDITORIAL DEPTH CARD (Minimal, refined hover tilt)
============================================================================ */
interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 3.2,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg)',
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setStyle({
      transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
      transition: 'transform 180ms ease-out',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg)',
      transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, willChange: 'transform' }}
      className={`relative ${className}`}
    >
      {children}
    </div>
  );
};

/* ============================================================================
   3. REFINED CONTEMPORARY EDITORIAL SPLIT-CTA (DUSTY ROSE / DEEP PLUM)
============================================================================ */
interface SplitPillLinkProps {
  to: string;
  label: string;
  variant?: 'gold' | 'primary' | 'dark' | 'light';
  className?: string;
}

export const SplitPillLink: React.FC<SplitPillLinkProps> = ({
  to,
  label,
  variant = 'primary',
  className = '',
}) => {
  const { isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const isPrimary = variant === 'gold' || variant === 'primary';

  const pillColors = isPrimary
    ? 'bg-[var(--primary)] text-[var(--primary-ink)] border-[var(--primary)] group-hover:bg-[var(--primary-hover)] group-hover:border-[var(--primary-hover)]'
    : variant === 'light'
    ? 'bg-[#FFFFFF] text-[#30252A] border-[#E9D9D9]'
    : 'bg-[var(--accent)] text-[var(--canvas)] border-[var(--accent)]';

  const circleColors = isPrimary
    ? 'bg-[var(--accent)] text-[#F7EEEE] border-[var(--accent)] group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)]'
    : variant === 'light'
    ? 'bg-[#FFFFFF] text-[#532E3A] border-[#E9D9D9]'
    : 'bg-[var(--primary)] text-[var(--primary-ink)] border-[var(--primary)]';

  return (
    <Link to={to} className={`group inline-flex items-center gap-1.5 ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-[4px] border px-5 py-2.5 text-xs sm:text-[13px] font-semibold transition-all duration-250 ${pillColors}`}
      >
        {label}
      </span>
      <span
        className={`inline-flex h-[40px] w-[40px] items-center justify-center rounded-[4px] border transition-all duration-250 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ${circleColors}`}
      >
        <ArrowIcon className="h-4 w-4" />
      </span>
    </Link>
  );
};

/* ============================================================================
   4. EDITORIAL ARCHITECTURAL SHOWCASE — AUTO-SCROLLING HORIZONTAL CAROUSEL
============================================================================ */
const SHOWCASE_AUTO_MS = 3800;

export const ArchitecturalShowcase3D: React.FC = () => {
  const { locale, isRtl, t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';

  const [filter, setFilter] = useState<'all' | 'two_rooms' | 'room_hall' | 'studio'>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [billingMode, setBillingMode] = useState<'monthly' | 'annual'>('monthly');
  const [paused, setPaused] = useState(false);

  const items = useMemo(() => {
    const preferredOrder = [
      'al-olaya-1-apt-614-balcony',
      'al-arid-1-apt-4-two-bedrooms',
      'al-aqeeq-1-apt-208-room-hall',
      'al-uraija-1-apt-6-two-bedrooms',
      'al-munsiyah-1-apt-2-two-bedrooms',
      'al-olaya-1-apt-615-studio',
      'al-olaya-1-apt-612-studio',
      'al-arid-1-apt-5-studio',
    ];
    const sorted = [...PROPERTIES].sort((a, b) => {
      const ia = preferredOrder.indexOf(a.slug);
      const ib = preferredOrder.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });
    const pool = sorted.filter((p) => (filter === 'all' ? true : p.classification === filter));
    return pool.slice(0, 6);
  }, [filter]);

  const safeIdx = activeIdx % Math.max(items.length, 1);

  useEffect(() => {
    setActiveIdx(0);
  }, [filter]);

  // Continuous smooth auto-scroll every 3.8s (restarts cleanly after manual navigation)
  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, SHOWCASE_AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [paused, activeIdx, items.length]);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % items.length);

  return (
    <div className="space-y-6">
      {/* Top Filter & Auto-Scroll Navigation Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 border border-[var(--border)] bg-[var(--card)] p-1 rounded-[6px] self-start">
          {[
            { id: 'all', ar: 'أبرز الوحدات', en: 'Featured All' },
            { id: 'two_rooms', ar: 'غرفتين وصالة', en: '2 Bedrooms' },
            { id: 'room_hall', ar: 'غرفة وصالة', en: '1 Bedroom' },
            { id: 'studio', ar: 'استديو', en: 'Studios' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--canvas)]'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                {t(tab.ar, tab.en)}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t('تشغيل التمرير التلقائي', 'Resume auto-scroll') : t('إيقاف التمرير التلقائي', 'Pause auto-scroll')}
            className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--primary)] transition-colors cursor-pointer"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5 text-[var(--primary)] fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5 text-[var(--primary)]" />
            )}
            <span className="hidden sm:inline">
              {paused ? t('تشغيل تلقائي', 'Auto') : t('تمرير تلقائي', 'Auto')}
            </span>
          </button>

          <span dir="ltr" className="text-xs font-semibold tracking-widest text-[var(--accent)] px-1">
            0{safeIdx + 1} <span className="text-[var(--ink-2)]">/ 0{items.length}</span>
          </span>

          <button
            type="button"
            onClick={goPrev}
            aria-label={t('السابق', 'Previous')}
            className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-ink)] transition-colors cursor-pointer"
          >
            {isRtl ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={t('التالي', 'Next')}
            className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-ink)] transition-colors cursor-pointer"
          >
            {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main Horizontal Auto-Scrolling Architectural Track */}
      <div
        dir="ltr"
        className="relative h-[540px] sm:h-[580px] lg:h-[620px] w-full overflow-hidden rounded-[8px] border border-[var(--border)] bg-[#21191E]"
      >
        <div
          className="flex h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{
            transform: `translate3d(-${safeIdx * 100}%, 0, 0)`,
          }}
        >
          {items.map((item, idx) => {
            const isCurrent = idx === safeIdx;
            const isAvailable = item.status === 'available';
            const computedPrice =
              billingMode === 'monthly'
                ? item.monthlyPrice
                : item.annualPrice ?? item.monthlyPrice * 11;

            return (
              <div
                key={item.slug}
                dir={isRtl ? 'rtl' : 'ltr'}
                aria-hidden={!isCurrent}
                className="relative h-full w-full shrink-0 overflow-hidden"
              >
                {/* Live Architectural Photo with Gentle Continuous Ken-Burns Motion */}
                <img
                  key={isCurrent ? `slide-kb-${item.slug}-${safeIdx}` : `slide-idle-${item.slug}`}
                  src={item.mainImage}
                  alt={t(item.titleAr, item.titleEn)}
                  className={`h-full w-full object-cover object-center ${
                    isCurrent && !paused ? 'animate-ken-burns' : 'scale-[1.02]'
                  }`}
                />

                {/* Calm Editorial Deep-Plum Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21191E]/90 via-[#21191E]/24 to-[#21191E]/26" />
                <div
                  className={`pointer-events-none absolute inset-0 ${
                    isRtl
                      ? 'bg-gradient-to-l from-[#21191E]/76 via-transparent to-transparent'
                      : 'bg-gradient-to-r from-[#21191E]/76 via-transparent to-transparent'
                  }`}
                />

                {/* Top Bar Inside Slide */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-[4px] px-3.5 py-1.5 text-xs font-semibold backdrop-blur-xs border ${
                        isAvailable
                          ? 'bg-[#532E3A]/92 text-[#F7EEEE] border-[#E8C4C5]/35'
                          : 'bg-[#21191E]/88 text-[#C2AEB4] border-[#49343D]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${isAvailable ? 'bg-[#E8C4C5]' : 'bg-[#C2AEB4]'}`}
                      />
                      {isAvailable ? t('متاحة للسكن الفوري', 'Available Now') : t('مشغولة حالياً', 'Rented')}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#21191E]/75 border border-[#F7EEEE]/18 px-3.5 py-1.5 text-xs font-medium text-[#F7EEEE] backdrop-blur-xs">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#D18B91]" />
                      {t('توثيق منصة إيجار', 'Ejar Verified')}
                    </span>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-2 rounded-[4px] bg-[#21191E]/70 border border-[#F7EEEE]/16 px-3.5 py-1.5 text-[11px] font-medium text-[#F7EEEE] backdrop-blur-xs">
                    <MapPin className="h-3.5 w-3.5 text-[#E8C4C5]" />
                    {t(`حي ${item.districtAr} · ${item.buildingNameAr}`, `${item.districtEn} · ${item.buildingNameEn}`)}
                  </span>
                </div>

                {/* Bottom Split Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-7 space-y-3.5 text-[#F7EEEE]">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8C4C5] sm:hidden">
                      <MapPin className="h-3.5 w-3.5" />
                      {t(`الرياض · حي ${item.districtAr}`, `Riyadh · ${item.districtEn}`)}
                    </p>
                    <h3 className="font-editorial display-title text-2xl sm:text-4xl lg:text-[2.6rem] text-[#F7EEEE] leading-[1.18] max-w-2xl">
                      {t(item.titleAr, item.titleEn)}
                    </h3>
                    <p className="max-w-xl text-sm text-[#F7EEEE]/82 leading-relaxed line-clamp-2 hidden sm:block">
                      {t(item.descriptionAr, item.descriptionEn)}
                    </p>
                    <div className="pt-2">
                      <SplitPillLink
                        to={`/properties/${item.slug}`}
                        label={t('اكتشف التفاصيل والحجز', 'Explore Residence')}
                        variant="primary"
                      />
                    </div>
                  </div>

                  {/* Editorial Floating Spec Card */}
                  <div
                    className={`lg:col-span-5 rounded-[6px] p-5 sm:p-6 border transition-colors duration-300 ${
                      isDark
                        ? 'bg-[#30232A]/95 text-[#F7EEEE] border-[#49343D]'
                        : 'bg-[#FFFFFF]/96 text-[#30252A] border-[#E9D9D9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4 mb-4">
                      <div>
                        <p className="text-[11px] font-medium text-[var(--ink-2)]">
                          {billingMode === 'monthly'
                            ? t('الإيجار الشهري', 'Monthly Rate')
                            : t('الإيجار السنوي', 'Annual Rate')}
                        </p>
                        <p className="font-display text-2xl sm:text-3xl font-semibold text-[var(--accent)] mt-0.5">
                          {formatPrice(computedPrice, locale)}
                        </p>
                      </div>

                      <div className="inline-flex rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-1 text-[11px] font-semibold shrink-0">
                        <button
                          type="button"
                          onClick={() => setBillingMode('monthly')}
                          className={`rounded-[3px] px-3 py-1.5 transition-colors cursor-pointer ${
                            billingMode === 'monthly'
                              ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                              : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {t('شهري', 'Monthly')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setBillingMode('annual')}
                          className={`rounded-[3px] px-3 py-1.5 transition-colors cursor-pointer ${
                            billingMode === 'annual'
                              ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                              : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {t('سنوي', 'Annual')}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-[var(--border)] text-xs">
                      <div className="pe-3">
                        <p className="text-[10.5px] text-[var(--ink-2)]">{t('نوع الوحدة', 'Unit Type')}</p>
                        <p className="mt-1 font-semibold text-[var(--ink)]">
                          {formatClassification(item.classification, locale)}
                        </p>
                      </div>
                      <div className="px-3">
                        <p className="text-[10.5px] text-[var(--ink-2)]">{t('الغرف والحمامات', 'Specs')}</p>
                        <p className="mt-1 font-semibold text-[var(--ink)] inline-flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1">
                            <BedDouble className="h-3.5 w-3.5 text-[var(--primary)]" />
                            {item.rooms}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Bath className="h-3.5 w-3.5 text-[var(--primary)]" />
                            {item.bathrooms}
                          </span>
                        </p>
                      </div>
                      <div className="ps-3">
                        <p className="text-[10.5px] text-[var(--ink-2)]">{t('التجهيز', 'Readiness')}</p>
                        <p className="mt-1 font-semibold text-[var(--accent)]">{t('مفروش بالكامل', 'Turnkey')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Synced Progress & Thumbnail Strip */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-2">
          {items.map((item, idx) => {
            const isCurrent = idx === safeIdx;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={t(item.titleAr, item.titleEn)}
                className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'w-12 bg-[var(--secondary)]'
                    : 'w-2.5 bg-[var(--secondary)] hover:bg-[var(--primary)]'
                }`}
              >
                {isCurrent && (
                  <span
                    key={`bar-${safeIdx}-${filter}-${paused}`}
                    style={{ animationDuration: `${SHOWCASE_AUTO_MS}ms` }}
                    className={`absolute inset-0 bg-[var(--primary)] ${
                      paused ? 'w-full' : 'animate-slide-progress'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {items.map((item, idx) => {
            const isCurrent = idx === safeIdx;
            return (
              <button
                key={`thumb-${item.slug}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={t(item.titleAr, item.titleEn)}
                className={`relative h-11 w-16 overflow-hidden rounded-[4px] border transition-all duration-250 cursor-pointer ${
                  isCurrent
                    ? 'border-[var(--primary)] ring-2 ring-[var(--primary)]/35 opacity-100'
                    : 'border-[var(--border)] opacity-60 hover:opacity-100'
                }`}
              >
                <img src={item.mainImage} alt="" className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   5. SIGNATURE COMPLEXES EDITORIAL SWITCHER
============================================================================ */
export const ComplexVerticalSwitcher: React.FC = () => {
  const { locale, t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';
  const featured = useMemo(() => BUILDINGS.slice(0, 4), []);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = featured[selectedIdx];

  return (
    <section className="relative min-h-[700px] lg:min-h-[86vh] w-full bg-[var(--canvas)] text-[var(--ink)] overflow-hidden flex items-center py-20 lg:py-24 border-y border-[var(--border)] transition-colors duration-300">
      {/* Subtle Full-Bleed Architectural Photo with Calm Editorial Scrim */}
      {featured.map((b, idx) => (
        <div
          key={b.id}
          aria-hidden={idx !== selectedIdx}
          className={`absolute inset-0 transition-all duration-700 ease-out ${
            idx === selectedIdx
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-104 pointer-events-none'
          }`}
        >
          <img
            src={b.image}
            alt={t(b.nameAr, b.nameEn)}
            className="h-full w-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-b from-[#21191E]/88 via-[#21191E]/74 to-[#21191E]/92'
                : 'bg-gradient-to-b from-[#F4E9E8]/92 via-[#F4E9E8]/78 to-[#F4E9E8]/94'
            }`}
          />
        </div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Monumental Typographic Switcher */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[var(--primary)]" />
              <p className="eyebrow text-[var(--primary)]">
                {t('مجمعات ماشي الأيقونية في الرياض', 'MASHI SIGNATURE RIYADH COMPLEXES')}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 sm:gap-3 pt-2">
              {featured.map((b, idx) => {
                const isActive = idx === selectedIdx;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => setSelectedIdx(idx)}
                    className={`group flex items-center gap-4 text-start transition-all duration-250 cursor-pointer ${
                      isActive
                        ? 'text-[var(--accent)] translate-x-2 rtl:-translate-x-2'
                        : 'text-[var(--ink-2)]/55 hover:text-[var(--accent)]'
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-250 ${
                        isActive ? 'bg-[var(--primary)] scale-100' : 'bg-[var(--secondary)] scale-50'
                      }`}
                    />
                    <span className="font-editorial text-4xl sm:text-6xl lg:text-[4rem] font-semibold leading-none">
                      {t(b.nameAr, b.nameEn)}
                    </span>
                    <span
                      className={`text-xs font-semibold transition-opacity ${
                        isActive ? 'opacity-100 text-[var(--primary)]' : 'opacity-0'
                      }`}
                    >
                      {t(`${b.totalUnits} وحدة`, `${b.totalUnits} Units`)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Detail Card */}
          <div className="lg:col-span-6">
            <div
              key={active.id}
              className="animate-hero-up rounded-[6px] border border-[var(--border)] bg-[var(--card)]/96 backdrop-blur-sm p-7 sm:p-10 space-y-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--primary)]">
                  <MapPin className="h-4 w-4" />
                  {t(
                    `حي ${active.districtAr} · ${active.streetAr}`,
                    `${active.districtEn} · ${active.streetEn}`
                  )}
                </span>
                <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  {t(`${active.totalUnits} شقة`, `${active.totalUnits} Apartments`)}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--accent)]">
                {t(active.nameAr, active.nameEn)}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-2)]">
                {t(active.descriptionAr, active.descriptionEn)}
              </p>

              <div className="flex flex-wrap gap-2">
                {(locale === 'ar' ? active.highlightsAr : active.highlightsEn).map((hl) => (
                  <span
                    key={hl}
                    className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--ink)]"
                  >
                    {hl}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <SplitPillLink
                  to={`/properties-list?building_id=${active.id}`}
                  label={t('استكشف وحدات المجمع', 'Explore Complex Units')}
                  variant="primary"
                />
                <Link
                  to="/properties-list?view=buildings"
                  className="text-xs font-semibold text-[var(--accent)] hover:text-[var(--primary)] transition-colors"
                >
                  {t('عرض كل المجمعات الـ 11 ←', 'View All 11 Complexes →')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   6. 3-CHAPTER 4-CORNER VERTICAL REEL STICKY EDITORIAL STORYTELLING
============================================================================ */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const StickyOrbital3DRunway: React.FC = () => {
  const { t } = useLanguage();
  const { activeTheme } = useTheme();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [mobileChapter, setMobileChapter] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(Math.max(-rect.top, 0), totalScrollable);
      setProgress(passed / totalScrollable);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const chapters = useMemo(
    () => [
      {
        badgeAr: '01 / عن شركة ماشي',
        badgeEn: '01 / ABOUT MASHI',
        titleAr: 'نسوّق، نطور، ونحقق قيمة سكنية',
        titleEn: 'Market, Develop & Craft Living Value',
        descAr:
          'شركة سعودية متخصصة في تشغيل وإدارة 190 شقة مفروشة عبر 11 مجمعاً سكنياً في 7 أحياء رئيسية بالرياض بمعيار ضيافة عصري.',
        descEn:
          'A Saudi residential operator managing 190 fully furnished apartments across 11 complexes in 7 prime Riyadh districts with hospitality-grade care.',
      },
      {
        badgeAr: '02 / مرونة وتجهيز فندقي',
        badgeEn: '02 / TURNKEY FLEXIBILITY',
        titleAr: 'اختر شقتك المفروشة بمرونة كاملة',
        titleEn: 'Move-In Ready Living on Your Terms',
        descAr:
          'خيارات مرنة للإيجار الشهري والنصف سنوي والسنوي مع دخول ذكي، مطابخ مجهزة بالكامل، وفواتير كهرباء وماء وإنترنت شاملة.',
        descEn:
          'Flexible monthly, semi-annual, and annual stays featuring keyless smart entry, fully equipped kitchens, and inclusive utilities & high-speed Wi-Fi.',
      },
      {
        badgeAr: '03 / ثقة وتوثيق رسمي',
        badgeEn: '03 / EJAR VERIFIED CARE',
        titleAr: 'إدارة متكاملة وعقود إيجار موثّقة',
        titleEn: 'Seamless Care & Ejar-Verified Leases',
        descAr:
          'توثيق رسمي فوري عبر منصة إيجار، مشرفون مخصصون لكل عمارة للمعاينة والصيانة، وتجربة سكن هادئة بلا أي عناء إداري.',
        descEn:
          'Official Ejar contract documentation, dedicated on-site building supervisors for viewings and maintenance, and effortless everyday peace of mind.',
      },
    ],
    []
  );

  const cornerReels = useMemo(
    () => [
      {
        id: 'top-left',
        posClass: 'top-[12%] left-[6.5%] xl:left-[8.5%]',
        stagger: 0,
        images: [PROPERTIES[1].mainImage, PROPERTIES[4].mainImage, BUILDINGS[0].image],
      },
      {
        id: 'top-right',
        posClass: 'top-[12%] right-[6.5%] xl:right-[8.5%]',
        stagger: 0.035,
        images: [PROPERTIES[0].mainImage, PROPERTIES[5].mainImage, BUILDINGS[1].image],
      },
      {
        id: 'bottom-left',
        posClass: 'bottom-[6%] left-[13%] xl:left-[16%]',
        stagger: 0.06,
        images: [PROPERTIES[2].mainImage, PROPERTIES[6].mainImage, HERO_SLIDES[1].image],
      },
      {
        id: 'bottom-right',
        posClass: 'bottom-[6%] right-[13%] xl:right-[16%]',
        stagger: 0.085,
        images: [ABOUT_CONTENT.image, PROPERTIES[3].mainImage, HERO_SLIDES[0].image],
      },
    ],
    []
  );

  const getReelOffsetPercent = (stagger: number): number => {
    const p = clamp01(progress - stagger * 0.5);
    const t1 = easeInOutCubic(clamp01((p - 0.22) / 0.22));
    const t2 = easeInOutCubic(clamp01((p - 0.6) / 0.22));
    const continuousIdx = t1 + t2;
    return (continuousIdx / 3) * 100;
  };

  const activeDesktopChapter = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;

  const jumpToChapter = (idx: number) => {
    setMobileChapter(idx);
    const el = runwayRef.current;
    if (!el || window.innerWidth < 1024) return;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targets = [0.05, 0.52, 0.94];
    const targetY = el.offsetTop + totalScrollable * targets[idx];
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <div ref={runwayRef} className="relative lg:min-h-[330vh]">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col items-center justify-between overflow-hidden pt-24 pb-10 lg:pt-[92px] lg:pb-9 px-5 sm:px-8">
        {/* 4 Editorial Corner Photo Windows */}
        <div aria-hidden="true" className="hidden lg:block pointer-events-none">
          {cornerReels.map((reel) => {
            const offsetPct = getReelOffsetPercent(reel.stagger);
            return (
              <div
                key={reel.id}
                className={`absolute ${reel.posClass} w-[195px] h-[225px] xl:w-[220px] xl:h-[252px] rounded-[8px] overflow-hidden border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-card)]`}
              >
                <div
                  className="flex flex-col w-full h-[300%]"
                  style={{
                    transform: `translate3d(0, -${offsetPct.toFixed(3)}%, 0)`,
                    willChange: 'transform',
                  }}
                >
                  {reel.images.map((src, i) => (
                    <div key={`${reel.id}-${i}`} className="h-1/3 w-full shrink-0 overflow-hidden">
                      <img
                        src={src}
                        alt=""
                        loading="eager"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Top-Center Brand Emblem */}
        <div className="relative z-10 flex flex-col items-center">
          <MashiLogo variant={activeTheme === 'dark' ? 'light' : 'dark'} compact />
        </div>

        {/* Center 3-Chapter Narrative */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-[540px] text-center py-8 lg:py-0">
          <div className="hidden lg:grid grid-cols-1 items-center min-h-[240px]">
            {chapters.map((ch, idx) => {
              const isActive = idx === activeDesktopChapter;
              const isPast = idx < activeDesktopChapter;
              return (
                <div
                  key={ch.badgeEn}
                  aria-hidden={!isActive}
                  style={{
                    gridArea: '1 / 1',
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? 'translate3d(0, 0, 0)'
                      : isPast
                      ? 'translate3d(0, -24px, 0)'
                      : 'translate3d(0, 24px, 0)',
                    transition:
                      'opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                  className="space-y-4"
                >
                  <p className="eyebrow text-[var(--primary)]">
                    {t(ch.badgeAr, ch.badgeEn)}
                  </p>
                  <h2 className="font-editorial display-title text-4xl xl:text-[3rem] text-[var(--accent)]">
                    {t(ch.titleAr, ch.titleEn)}
                  </h2>
                  <p className="text-base leading-relaxed text-[var(--ink-2)]">
                    {t(ch.descAr, ch.descEn)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile 3-Chapter Narrative */}
          <div className="lg:hidden space-y-5">
            <div className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--card)] p-1">
              {chapters.map((ch, idx) => {
                const isMobActive = idx === mobileChapter;
                return (
                  <button
                    key={`mob-tab-${ch.badgeEn}`}
                    type="button"
                    onClick={() => setMobileChapter(idx)}
                    aria-pressed={isMobActive}
                    aria-label={t(ch.titleAr, ch.titleEn)}
                    className={`min-h-[34px] rounded-[3px] px-4 text-xs font-semibold transition-colors cursor-pointer ${
                      isMobActive
                        ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                        : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <p className="eyebrow text-[var(--primary)]">
                {t(chapters[mobileChapter].badgeAr, chapters[mobileChapter].badgeEn)}
              </p>
              <h2
                key={`mob-ch-${mobileChapter}`}
                className="font-editorial display-title text-3xl sm:text-4xl text-[var(--accent)] animate-hero-up"
              >
                {t(chapters[mobileChapter].titleAr, chapters[mobileChapter].titleEn)}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-2)]">
                {t(chapters[mobileChapter].descAr, chapters[mobileChapter].descEn)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 pt-2">
              {cornerReels.map((reel) => (
                <div
                  key={`mob-${reel.id}`}
                  className="relative aspect-[4/4.3] rounded-[6px] overflow-hidden border border-[var(--border)] bg-[var(--card)]"
                >
                  <div
                    className="absolute inset-x-0 top-0 flex flex-col w-full h-[300%] transition-transform duration-700 ease-out"
                    style={{
                      transform: `translate3d(0, -${(mobileChapter / 3) * 100}%, 0)`,
                    }}
                  >
                    {reel.images.map((src, i) => (
                      <div key={`mob-${reel.id}-${i}`} className="h-1/3 w-full shrink-0 overflow-hidden">
                        <img src={src} alt="" loading="eager" className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Indicators */}
          <div className="mt-6 hidden lg:flex items-center justify-center gap-2.5">
            {chapters.map((ch, idx) => {
              const isDeskActive = idx === activeDesktopChapter;
              return (
                <button
                  key={ch.badgeEn}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  aria-label={t(ch.titleAr, ch.titleEn)}
                  className="p-2 cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isDeskActive ? 'w-10 bg-[var(--primary)]' : 'w-2.5 bg-[var(--secondary)] hover:bg-[var(--primary)]/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-4 lg:pt-0">
          <SplitPillLink
            to="/properties-list"
            label={t('استكشف الشقق المتاحة', 'Explore Available Units')}
            variant="primary"
          />
          <Link to="/p/story" className="btn-outline-dark !py-2.5 !px-5 !text-xs">
            {t('اقرأ قصتنا', 'Our Story')}
          </Link>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   7. RIYADH ARCHITECTURAL MARQUEE TICKER
============================================================================ */
export const RiyadhMarquee: React.FC = () => {
  const { t } = useLanguage();
  const items = [...DISTRICTS, ...DISTRICTS];

  return (
    <div className="overflow-hidden border-y border-[var(--border)] bg-[var(--card)] py-4 select-none">
      <div className="animate-marquee flex items-center gap-10" dir="ltr">
        {items.map((d, idx) => (
          <Link
            key={`${d.id}-${idx}`}
            to={`/properties-list?district_id=${d.id}`}
            className="inline-flex items-center gap-4 text-sm font-medium text-[var(--ink-2)] hover:text-[var(--primary)] transition-colors shrink-0"
          >
            <span className="font-display text-lg font-semibold text-[var(--accent)]">
              {t(d.nameAr, d.nameEn)}
            </span>
            <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] text-[var(--primary)]">
              {t(`${d.unitCount} وحدة`, `${d.unitCount} units`)}
            </span>
            <span className="text-[var(--secondary)]">·</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   8. EDITORIAL JOURNAL CAROUSEL
============================================================================ */
export const MagneticJournalCarousel: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
      {BLOG_ARTICLES.slice(0, 3).map((article) => (
        <Link
          key={article.slugEn}
          to={`/blog/${article.slugEn}`}
          className="luxury-card group flex h-full flex-col justify-between rounded-[6px] border border-[var(--border)] bg-[var(--card)] p-6 transition-colors"
        >
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[var(--primary)]">
                {t(article.categoryAr, article.categoryEn)}
              </span>
              <span className="text-[var(--ink-2)]">
                {t(article.dateAr, article.dateEn)}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--accent)] leading-snug group-hover:text-[var(--primary)] transition-colors line-clamp-2">
              {t(article.titleAr, article.titleEn)}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--ink-2)] line-clamp-2">
              {t(article.excerptAr, article.excerptEn)}
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--surface)]">
              <img
                src={article.coverImage}
                alt={t(article.titleAr, article.titleEn)}
                loading="lazy"
                className="editorial-img h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent)] group-hover:text-[var(--primary)] transition-colors">
              <span>{t('اقرأ المقال كاملاً', 'Read Full Article')}</span>
              <ArrowIcon className="h-4 w-4" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
