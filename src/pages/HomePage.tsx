import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Quote,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PropertyCard } from '../components/PropertyCard';
import { CountUp, Reveal } from '../components/Motion';
import { CinematicStripIntro } from '../components/CinematicStripIntro';
import {
  ArchitecturalShowcase3D,
  ComplexVerticalSwitcher,
  MagneticJournalCarousel,
  RiyadhMarquee,
  ScrollThemeZone,
  SplitPillLink,
  StickyOrbital3DRunway,
  Tilt3DCard,
} from '../components/Luxury3D';
import { RealEstate3DExplorer } from '../components/explorer/RealEstate3DExplorer';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import {
  ABOUT_CONTENT,
  CONTACT_INFO,
  DISTRICTS,
  HERO_SLIDES,
  PROPERTIES,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/mashiData';

const ANIMATED_STATS = [
  {
    target: 111,
    suffix: '+',
    labelAr: 'منزل متاح ومُدار',
    labelEn: 'Managed Residences',
    noteAr: 'ضمن 190 وحدة سكنية مسجلة',
    noteEn: 'Across 190 total listed units',
  },
  {
    target: 1940,
    suffix: '+',
    labelAr: 'صفقة وعقد ناجح',
    labelEn: 'Successful Leases',
    noteAr: 'عقود موثقة عبر منصة إيجار',
    noteEn: 'Documented via Ejar platform',
  },
  {
    target: 11,
    suffix: '',
    labelAr: 'مجمع وعمارة سكنية',
    labelEn: 'Residential Complexes',
    noteAr: 'تغطي 7 أحياء رئيسية في الرياض',
    noteEn: 'Spanning 7 key Riyadh districts',
  },
  {
    target: 7,
    suffix: '',
    labelAr: 'أحياء استراتيجية بالرياض',
    labelEn: 'Prime Riyadh Districts',
    noteAr: 'من العليا والعقيق إلى النرجس والعارض',
    noteEn: 'From Al Olaya & Al Aqeeq to Al Narjis',
  },
];

export const HomePage: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';
  const navigate = useNavigate();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [slideIndex, setSlideIndex] = useState(0);
  const [introActive, setIntroActive] = useState(true);
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });

  const handleIntroComplete = useCallback((selectedIdx: number) => {
    setSlideIndex(selectedIdx);
    setIntroActive(false);
  }, []);

  useEffect(() => {
    if (introActive) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [introActive]);

  const [districtId, setDistrictId] = useState('');
  const [classification, setClassification] = useState('');
  const [status, setStatus] = useState('');

  const [reviewsPaused, setReviewsPaused] = useState(false);

  const [consultName, setConsultName] = useState('');
  const [consultPhone, setConsultPhone] = useState('');
  const [consultEmail, setConsultEmail] = useState('');
  const [consultDistrict, setConsultDistrict] = useState('');
  const [consultSent, setConsultSent] = useState(false);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (districtId) params.set('district_id', districtId);
    if (classification) params.set('classification', classification);
    if (status) params.set('status', status);
    navigate(`/properties-list${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultSent(true);
  };

  const activeSlide = HERO_SLIDES[slideIndex];
  const gridFeaturedProperties = PROPERTIES.filter((p) => p.featured).slice(0, 6);
  const scrollingReviews = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <Layout darkHero>
      {/* 5-Strip Cinematic Filmstrip Intro (Plays on Load + Replayable from Hero) */}
      <CinematicStripIntro active={introActive} onComplete={handleIntroComplete} />

      {/* =====================================================================
          ZONE 1 (DARK): CINEMATIC HERO CAROUSEL & OBSIDIAN SEARCH CONSOLE
      ====================================================================== */}
      <ScrollThemeZone theme="dark">
        <section
          id="hero-search"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            setHeroParallax({ x: nx, y: ny });
          }}
          onMouseLeave={() => setHeroParallax({ x: 0, y: 0 })}
          className={`relative min-h-[600px] lg:min-h-[76vh] max-h-[780px] flex flex-col justify-between overflow-hidden pt-24 pb-7 lg:pt-28 lg:pb-9 transition-colors duration-300 ${
            isDark ? 'bg-[#21191E] text-[#F7EEEE]' : 'bg-[#F4E9E8] text-[#30252A]'
          }`}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === slideIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isCurrent}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <div
                  className="h-full w-full transition-transform duration-700 ease-out will-change-transform"
                  style={{
                    transform: `translate3d(${(-heroParallax.x * 14).toFixed(1)}px, ${(-heroParallax.y * 10).toFixed(1)}px, 0) scale(1.035)`,
                  }}
                >
                  <img
                    key={isCurrent ? `kb-${slide.id}-${slideIndex}` : `idle-${slide.id}`}
                    src={slide.image}
                    alt={t(slide.titleAr, slide.titleEn)}
                    className={`h-full w-full object-cover object-center transition-all duration-700 ${
                      isCurrent ? 'animate-ken-burns' : ''
                    } ${!isDark ? 'brightness-105 contrast-95' : ''}`}
                  />
                </div>
                <div
                  className={`absolute inset-0 transition-colors duration-300 ${
                    isDark
                      ? 'bg-gradient-to-b from-[#21191E]/80 via-[#21191E]/46 to-[#21191E]/95'
                      : 'bg-gradient-to-b from-[#F4E9E8]/88 via-[#F4E9E8]/58 to-[#F4E9E8]/96'
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-colors duration-300 ${
                    isDark
                      ? isRtl
                        ? 'bg-gradient-to-l from-[#21191E]/90 via-[#21191E]/60 to-[#21191E]/15'
                        : 'bg-gradient-to-r from-[#21191E]/90 via-[#21191E]/60 to-[#21191E]/15'
                      : isRtl
                      ? 'bg-gradient-to-l from-[#F4E9E8]/94 via-[#F4E9E8]/74 to-[#F4E9E8]/18'
                      : 'bg-gradient-to-r from-[#F4E9E8]/94 via-[#F4E9E8]/74 to-[#F4E9E8]/18'
                  }`}
                />
              </div>
            );
          })}

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 my-auto py-4 lg:py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div key={activeSlide.id} className="lg:col-span-8 space-y-4">
                <div className="animate-hero-up inline-flex items-center gap-2 rounded-[4px] border border-[var(--border)] bg-[var(--card)]/92 px-3 py-1 backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span className="eyebrow text-[var(--accent)]">
                    {t(activeSlide.tagAr, activeSlide.tagEn)}
                  </span>
                </div>

                <h1 className="animate-hero-up-delay-1 font-editorial display-title text-[2rem] sm:text-[2.85rem] lg:text-[3.55rem] font-semibold text-[var(--accent)] max-w-3xl">
                  {t(activeSlide.titleAr, activeSlide.titleEn)}
                </h1>

                <p className="animate-hero-up-delay-2 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-2)]">
                  {t(activeSlide.subtitleAr, activeSlide.subtitleEn)}
                </p>

                <div className="animate-hero-up-delay-3 flex flex-wrap items-center gap-3 pt-1">
                  <SplitPillLink
                    to="/properties-list"
                    label={t('استكشف الشقق المتاحة', 'Explore Available Residences')}
                    variant="primary"
                  />
                  <Link to="/neighborhoods" className="btn-outline-dark !py-2.5 !px-5 !text-xs">
                    <span>{t('تصفح أحياء الرياض', 'Browse Riyadh Districts')}</span>
                  </Link>
                </div>
              </div>

              {/* Editorial Slide Controls Pill */}
              <div className="lg:col-span-4 flex items-center lg:justify-end pt-2">
                <div className="inline-flex items-center gap-4 rounded-[4px] border border-[var(--border)] bg-[var(--card)]/92 px-4 py-2 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setIntroActive(true)}
                    title={t('إعادة العرض السينمائي', 'Replay Cinematic Intro')}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold text-[var(--primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span className="hidden sm:inline">{t('عرض المقدمة', 'Intro')}</span>
                  </button>

                  <span className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />

                  <div
                    dir="ltr"
                    className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[var(--accent)]"
                  >
                    <span>0{slideIndex + 1}</span>
                    <span className="text-[var(--ink-2)]/50">/</span>
                    <span className="text-[var(--ink-2)]">0{HERO_SLIDES.length}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`relative h-[3px] rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                          idx === slideIndex
                            ? 'w-10 bg-[var(--secondary)]'
                            : 'w-3.5 bg-[var(--secondary)] hover:bg-[var(--primary)]'
                        }`}
                      >
                        {idx === slideIndex && !introActive && (
                          <span
                            key={`prog-${slideIndex}`}
                            className="absolute inset-0 animate-slide-progress bg-[var(--primary)]"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                      }
                      aria-label={t('الشريحة السابقة', 'Previous slide')}
                      className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-ink)] cursor-pointer"
                    >
                      {isRtl ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                      aria-label={t('الشريحة التالية', 'Next slide')}
                      className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-ink)] cursor-pointer"
                    >
                      {isRtl ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Search Console */}
          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 mt-4">
            <form
              onSubmit={handleHeroSearch}
              className="rounded-[6px] border border-[var(--border)] border-t-[2px] border-t-[var(--primary)] bg-[var(--card)]/96 backdrop-blur-sm text-[var(--ink)] shadow-[var(--shadow-card)] p-3.5 sm:p-4 lg:p-5 transition-colors duration-300"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
                <div className="lg:col-span-4">
                  <label
                    htmlFor="hero-district"
                    className="block text-[11px] font-semibold text-[var(--accent)] mb-1.5"
                  >
                    {t('الحي في الرياض', 'RIYADH NEIGHBORHOOD')}
                  </label>
                  <select
                    id="hero-district"
                    name="district_id"
                    value={districtId}
                    onChange={(e) => setDistrictId(e.target.value)}
                    className="mashi-input"
                  >
                    <option value="">{t('جميع الأحياء السبعة (الرياض)', 'All 7 Riyadh Districts')}</option>
                    {DISTRICTS.map((d) => (
                      <option key={d.id} value={String(d.id)}>
                        {t(`${d.nameAr} (${d.unitCount} وحدة)`, `${d.nameEn} (${d.unitCount} units)`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="hero-class"
                    className="block text-[11px] font-semibold text-[var(--accent)] mb-1.5"
                  >
                    {t('تصنيف الشقة', 'APARTMENT TYPE')}
                  </label>
                  <select
                    id="hero-class"
                    name="classification"
                    value={classification}
                    onChange={(e) => setClassification(e.target.value)}
                    className="mashi-input"
                  >
                    <option value="">{t('كل التصنيفات', 'All Classifications')}</option>
                    <option value="studio">{t('استديو', 'Studio')}</option>
                    <option value="room_hall">{t('غرفة وصالة', '1 Bedroom & Living')}</option>
                    <option value="two_rooms">{t('غرفتين وصالة', '2 Bedrooms & Living')}</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="hero-status"
                    className="block text-[11px] font-semibold text-[var(--accent)] mb-1.5"
                  >
                    {t('حالة الشقة', 'AVAILABILITY STATUS')}
                  </label>
                  <select
                    id="hero-status"
                    name="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mashi-input"
                  >
                    <option value="">{t('كل الحالات', 'All Statuses')}</option>
                    <option value="available">{t('متاحة (خالية)', 'Available Now')}</option>
                    <option value="rented">{t('مشغولة', 'Rented')}</option>
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <button type="submit" className="btn-gold w-full h-[46px]">
                    <Search className="h-4 w-4" />
                    <span>{t('بحث', 'Search')}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>
      </ScrollThemeZone>

      {/* =====================================================================
          ZONE 2 (AUTO LIGHT): STATS LEDGER + 3D ARCHITECTURAL SHOWCASE + GRID
      ====================================================================== */}
      <ScrollThemeZone theme="light">
        {/* Section 02 — Achievements Ledger */}
        <section className="border-b border-[var(--border)] py-10 lg:py-14">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                <div>
                  <p className="eyebrow text-[var(--gold-ink)]">
                    {t('01 / إنجازاتنا', '01 / OUR ACHIEVEMENTS')}
                  </p>
                  <h2 className="font-display display-title text-2xl sm:text-3xl lg:text-[2.2rem] text-[var(--ink)] mt-1.5">
                    {t('منصتنا في أرقام', 'Our Platform in Numbers')}
                  </h2>
                </div>
                <p className="max-w-md text-xs sm:text-sm text-[var(--ink-2)]">
                  {t(
                    'أرقام حقيقية تعكس ثقة السكان وحجم محفظة ماشي التشغيلية في مختلف أحياء الرياض.',
                    'Verified portfolio figures reflecting resident trust and Mashi’s managed footprint across Riyadh.'
                  )}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-s border-[var(--border)]">
              {ANIMATED_STATS.map((stat, idx) => (
                <Reveal key={stat.labelEn} delay={idx * 85}>
                  <div className="group h-full border-e border-b border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 transition-colors hover:bg-[var(--surface)]">
                    <p className="font-display text-3xl sm:text-4xl font-semibold text-[var(--accent)]">
                      <CountUp target={stat.target} suffix={stat.suffix} />
                    </p>
                    <div className="my-2.5 h-[2px] w-7 bg-[var(--primary)] transition-all duration-300 group-hover:w-12" />
                    <p className="text-xs sm:text-sm font-semibold text-[var(--ink)]">
                      {t(stat.labelAr, stat.labelEn)}
                    </p>
                    <p className="mt-1 text-[11.5px] text-[var(--ink-2)]">
                      {t(stat.noteAr, stat.noteEn)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03 — 3D Architectural Showcase + Featured 3D Property Grid */}
        <section className="py-12 lg:py-16 overflow-x-clip">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-9">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[var(--gold-ink)]">
                    {t('02 / أجدد وأبرز وحداتنا', '02 / EXCLUSIVE ARCHITECTURAL PORTFOLIO')}
                  </p>
                  <h2 className="font-display display-title text-2xl sm:text-3xl lg:text-[2.35rem] text-[var(--ink)] mt-1.5">
                    {t('أبرز عقاراتنا المختارة', 'Signature Curated Residences')}
                  </h2>
                </div>
                <SplitPillLink
                  to="/properties-list"
                  label={t('عرض جميع العقارات (190)', 'View All Properties (190)')}
                  variant="gold"
                />
              </div>
            </Reveal>

            {/* Full-Width 3D Architectural Showcase + Floating Spec Dock */}
            <Reveal delay={70}>
              <ArchitecturalShowcase3D />
            </Reveal>

            {/* Balanced 6-Card Residence Grid — Row 1 glides from Right, Row 2 glides from Left */}
            <div className="spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
              {gridFeaturedProperties.map((property, idx) => {
                const isFirstRow = idx < 3;
                return (
                  <Reveal
                    key={property.slug}
                    delay={(idx % 3) * 110}
                    direction={isFirstRow ? 'right' : 'left'}
                    once={false}
                    className="spotlight-grid-item h-full"
                  >
                    <PropertyCard property={property} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollThemeZone>

      {/* =====================================================================
          ZONE 3: SIGNATURE COMPLEXES SWITCHER + PHOTOREALISTIC 2.5D/3D EXPLORER
      ====================================================================== */}
      <ScrollThemeZone theme="dark" id="buildings">
        <ComplexVerticalSwitcher />

        {/* Photorealistic 2.5D Aerial Exterior → Building → Floor Plan → 360° Interior Walkthrough */}
        <RealEstate3DExplorer />
      </ScrollThemeZone>

      {/* =====================================================================
          ZONE 4 (AUTO LIGHT): STICKY 3D ORBITAL STORYTELLING — ABOUT MASHI
      ====================================================================== */}
      <ScrollThemeZone theme="light">
        <section className="border-b border-[var(--border)]">
          <StickyOrbital3DRunway />

          {/* 3 Numbered Pillars Ledger Below Runway */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-[var(--border)] pt-8">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={idx * 90}>
                  <Tilt3DCard maxTilt={4.5} className="h-full">
                    <div className="h-full border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 space-y-2.5 rounded-[4px]">
                      <span className="font-display text-2xl font-bold text-[var(--gold-ink)]">
                        {pillar.index}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                        {t(pillar.titleAr, pillar.titleEn)}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-2)]">
                        {t(pillar.descAr, pillar.descEn)}
                      </p>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollThemeZone>

      {/* =====================================================================
          ZONE 5 (AUTO DARK): WHY CHOOSE US + MARQUEE + MAGNETIC JOURNAL
      ====================================================================== */}
      <ScrollThemeZone theme="dark">
        {/* Why Choose Us Matrix (#services) */}
        <section id="services" className="py-12 lg:py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-9">
                <div className="lg:col-span-7">
                  <p className="eyebrow text-[var(--gold-ink)]">
                    {t('05 / لماذا تختارنا', '05 / WHY CHOOSE US')}
                  </p>
                  <h2 className="font-display display-title text-2xl sm:text-3xl lg:text-[2.35rem] text-[var(--ink)] mt-1.5">
                    {t('مميزات خدماتنا الاستثنائية', 'Our Exceptional Service Features')}
                  </h2>
                </div>
                <p className="lg:col-span-5 text-xs sm:text-sm leading-relaxed text-[var(--ink-2)]">
                  {t(
                    'نحرص في منصتنا على تقديم أفضل مستويات الخدمة لضمان تجربة سكنية واستثمارية فريدة وموثوقة تفوق توقعاتكم.',
                    'We uphold hospitality-grade standards across every managed building to deliver a reliable, seamless living experience that exceeds expectations.'
                  )}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHY_CHOOSE_US.map((feature, idx) => (
                <Reveal key={feature.index} delay={idx * 90} className="h-full">
                  <Tilt3DCard maxTilt={5.5} className="h-full">
                    <div className="group relative h-full border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 rounded-[6px] transition-colors hover:border-[var(--primary)]">
                      <span className="absolute inset-x-0 top-0 h-[2px] bg-[var(--primary)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                      <span className="font-display text-2xl font-semibold text-[var(--primary)]">
                        {feature.index}
                      </span>
                      <div className="my-3.5 h-px w-8 bg-[var(--secondary)] transition-all duration-300 group-hover:w-14 group-hover:bg-[var(--primary)]" />
                      <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[var(--accent)]">
                        {t(feature.titleAr, feature.titleEn)}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--ink-2)]">
                        {t(feature.descAr, feature.descEn)}
                      </p>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Infinite Riyadh Architectural Marquee */}
        <RiyadhMarquee />

        {/* Mashi Journal with Magnetic Custom Cursor */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[var(--gold-ink)]">
                    {t('06 / المركز الإعلامي ومدونة ماشي', '06 / MASHI JOURNAL & INSIGHTS')}
                  </p>
                  <h2 className="font-display display-title text-2xl sm:text-3xl lg:text-[2.35rem] text-[var(--ink)] mt-1.5">
                    {t('الأكثر رواجًا من مدونتنا', 'Trending from Our Journal')}
                  </h2>
                </div>
                <SplitPillLink
                  to="/blog"
                  label={t('عرض كل المقالات (251)', 'All Articles (251)')}
                  variant="gold"
                />
              </div>
            </Reveal>

            <MagneticJournalCarousel />
          </div>
        </section>
      </ScrollThemeZone>

      {/* =====================================================================
          ZONE 6 (AUTO LIGHT): TESTIMONIALS & PRIVATE CONSULTATION CONCIERGE
      ====================================================================== */}
      <ScrollThemeZone theme="light">
        {/* Testimonials — Compact 3-Card Side-by-Side Horizontal Scrolling Showcase */}
        <section id="agents" className="border-t border-[var(--border)] py-11 lg:py-14 overflow-hidden">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
                <div>
                  <p className="eyebrow text-[var(--gold-ink)]">
                    {t('07 / شهادات عملائنا', '07 / CLIENT TESTIMONIALS')}
                  </p>
                  <h2 className="font-display display-title text-2xl sm:text-3xl lg:text-[2.2rem] text-[var(--ink)] mt-1.5">
                    {t('آراء عملائنا المميزين', 'Our Featured Client Reviews')}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setReviewsPaused((p) => !p)}
                  className="inline-flex items-center gap-2 self-start sm:self-auto rounded-[4px] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--primary)] transition-colors cursor-pointer"
                >
                  {reviewsPaused ? (
                    <Play className="h-3.5 w-3.5 text-[var(--primary)] fill-current" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 text-[var(--primary)]" />
                  )}
                  <span>
                    {reviewsPaused
                      ? t('تشغيل التمرير التلقائي', 'Resume Scrolling')
                      : t('تمرير تلقائي سلس', 'Smooth Auto-Scroll')}
                  </span>
                </button>
              </div>
            </Reveal>

            {/* Compact 3-Card Horizontal Scrolling Track with Soft Editorial Edge Fades */}
            <div dir="ltr" className="relative overflow-hidden py-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[var(--canvas)] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[var(--canvas)] to-transparent"
              />

              <div
                className={`animate-reviews-marquee gap-5 pr-5 ${reviewsPaused ? 'is-paused' : ''}`}
              >
                {scrollingReviews.map((review, idx) => (
                  <article
                    key={`${review.id}-${idx}`}
                    dir={isRtl ? 'rtl' : 'ltr'}
                    className="luxury-card group flex w-[300px] sm:w-[345px] lg:w-[375px] shrink-0 flex-col justify-between rounded-[6px] border border-[var(--border)] bg-[var(--card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="h-3.5 w-3.5 fill-[var(--primary)] text-[var(--primary)]"
                            />
                          ))}
                        </div>
                        <Quote className="h-4 w-4 text-[var(--primary)]/45" />
                      </div>

                      <blockquote className="font-editorial text-sm sm:text-base font-medium text-[var(--accent)] leading-relaxed line-clamp-3">
                        {t(review.quoteAr, review.quoteEn)}
                      </blockquote>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[var(--border)] flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-bold text-[var(--primary)]">
                        {t(review.nameAr, review.nameEn).charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-[var(--ink)] truncate">
                          {t(review.nameAr, review.nameEn)}
                        </p>
                        <p className="text-[11px] text-[var(--ink-2)] truncate">
                          {t(review.cityAr, review.cityEn)} · {t(review.verifiedNoteAr, review.verifiedNoteEn)}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Private Consultation Concierge (#contact) */}
        <section id="contact" className="pb-14 pt-4">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-strong)] bg-[var(--card)] shadow-[var(--shadow-card)] overflow-hidden rounded-[6px]">
                <div className="editorial-plum-band lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="eyebrow text-[#E8C4C5]">
                      {t('08 / تواصل حصري', '08 / EXCLUSIVE CONTACT')}
                    </p>
                    <h2 className="font-editorial display-title text-2xl sm:text-3xl text-[#F7EEEE]">
                      {t('لنبني مستقبلك الاستثنائي معاً', 'Let’s Build Your Exceptional Future Together')}
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#E8C4C5]/85">
                      {t(
                        'دعنا نساعدك في اتخاذ الخطوة التالية نحو سكنك الفاخر في الرياض. تواصل معنا اليوم لترتيب جلسة استشارية خاصة ومجانية أو حجز معاينة فورية.',
                        'Let our Riyadh leasing advisors guide you to the right furnished residence. Reach out today to arrange a private, complimentary consultation or viewing.'
                      )}
                    </p>
                  </div>

                  <div className="mt-7 space-y-3 border-t border-[#F7EEEE]/16 pt-6 text-sm">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-3 text-[#F7EEEE] hover:text-[#E8C4C5] transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#D18B91]" />
                      <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex items-center gap-3 text-[#F7EEEE] hover:text-[#E8C4C5] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#D18B91]" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 pt-1 text-xs font-semibold text-[#E8C4C5] hover:underline"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D18B91]" />
                      <span>{t('محادثة مباشرة عبر واتساب', 'Direct WhatsApp Advisory')}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 bg-[var(--card)]">
                  {consultSent ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4 animate-page-enter">
                      <div className="flex h-14 w-14 items-center justify-center rounded-[4px] bg-[var(--primary-soft)] border border-[var(--primary)]/40 text-[var(--primary)]">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h3 className="font-display text-3xl text-[var(--ink)]">
                        {t('تم استلام طلب الاستشارة بنجاح', 'Consultation Request Received')}
                      </h3>
                      <p className="max-w-md text-sm text-[var(--ink-2)]">
                        {t(
                          'شكراً لتواصلك مع شركة ماشي للتسويق العقاري. سيقوم مستشارنا بالتواصل معك قريباً. (عرض تفاعلي ضمن النموذج التصميمي)',
                          'Thank you for contacting Mashi Real Estate Marketing. An advisor will be in touch shortly. (Interactive prototype confirmation)'
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setConsultSent(false);
                          setConsultName('');
                          setConsultPhone('');
                          setConsultEmail('');
                          setConsultDistrict('');
                        }}
                        className="btn-outline-dark text-xs mt-2"
                      >
                        {t('إرسال طلب آخر', 'Send Another Request')}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleConsultSubmit} className="space-y-5">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                          {t('اطلب استشارة عقارية مجانية', 'Request a Complimentary Consultation')}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--ink-muted)]">
                          {t(
                            'أضف بياناتك وسنقترح عليك أفضل الوحدات المتاحة حسب ميزانيتك والحي المفضل.',
                            'Share your details and our team will curate the best available units for your budget and preferred district.'
                          )}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="consult-name" className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                            {t('الاسم الكامل *', 'Full Name *')}
                          </label>
                          <input
                            id="consult-name"
                            name="name"
                            type="text"
                            required
                            value={consultName}
                            onChange={(e) => setConsultName(e.target.value)}
                            placeholder={t('الاسم الكامل', 'Your full name')}
                            className="mashi-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="consult-phone" className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                            {t('رقم الجوال / واتساب *', 'Mobile / WhatsApp *')}
                          </label>
                          <input
                            id="consult-phone"
                            name="phone"
                            type="tel"
                            required
                            value={consultPhone}
                            onChange={(e) => setConsultPhone(e.target.value)}
                            placeholder="05XXXXXXXX"
                            dir="ltr"
                            className="mashi-input"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="consult-email" className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                            {t('البريد الإلكتروني *', 'Email Address *')}
                          </label>
                          <input
                            id="consult-email"
                            name="email"
                            type="email"
                            required
                            value={consultEmail}
                            onChange={(e) => setConsultEmail(e.target.value)}
                            placeholder="name@example.com"
                            dir="ltr"
                            className="mashi-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="consult-district" className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                            {t('الحي المفضل بالرياض', 'Preferred Riyadh District')}
                          </label>
                          <select
                            id="consult-district"
                            name="district"
                            value={consultDistrict}
                            onChange={(e) => setConsultDistrict(e.target.value)}
                            className="mashi-input"
                          >
                            <option value="">{t('أي حي مناسب', 'Any Suitable District')}</option>
                            {DISTRICTS.map((d) => (
                              <option key={d.id} value={String(d.id)}>
                                {t(d.nameAr, d.nameEn)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button type="submit" className="btn-primary w-full sm:w-auto">
                          <span>{t('اطلب استشارة مجانية', 'Request Free Consultation')}</span>
                          <ArrowIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </ScrollThemeZone>
    </Layout>
  );
};
