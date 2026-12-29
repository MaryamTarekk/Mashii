import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Globe,
  Heart,
  Menu,
  Monitor,
  Moon,
  Phone,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { ThemePreference, useTheme } from '../context/ThemeContext';
import { DISTRICTS } from '../data/mashiData';
import { MashiLogo } from './MashiLogo';

interface HeaderProps {
  darkHero?: boolean;
}

export const Header: React.FC<HeaderProps> = () => {
  const { locale, isRtl, toggleLocale, t } = useLanguage();
  const { favorites } = useFavorites();
  const { preference, activeTheme, setPreference } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  const themeMenuRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isDark = activeTheme === 'dark';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setThemeMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setThemeMenuOpen(false);
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const navItems = [
    { label: t('الرئيسية', 'Home'), to: '/' },
    { label: t('العقارات', 'Properties'), to: '/properties-list' },
    { label: t('الأحياء', 'Neighborhoods'), to: '/neighborhoods' },
    { label: t('المدونة', 'Journal'), to: '/blog' },
    { label: t('لماذا تختارنا', 'Why Us'), to: '/#services' },
    { label: t('تواصل معنا', 'Contact'), to: '/contact' },
  ];

  const themeOptions: Array<{
    id: ThemePreference;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: 'light', label: t('فاتح', 'Light'), icon: <Sun className="h-3.5 w-3.5" /> },
    { id: 'dark', label: t('داكن', 'Dark'), icon: <Moon className="h-3.5 w-3.5" /> },
    { id: 'system', label: t('النظام', 'System'), icon: <Monitor className="h-3.5 w-3.5" /> },
  ];

  const activeThemeOption =
    themeOptions.find((o) => o.id === preference) ?? themeOptions[2];

  const handleNavClick = (to: string, e: React.MouseEvent) => {
    if (to.startsWith('/#')) {
      e.preventDefault();
      const id = to.slice(2);
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
      setDrawerOpen(false);
    }
  };

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    setSearchOpen(false);
    setQuickQuery('');
    navigate(q ? `/properties-list?q=${encodeURIComponent(q)}` : '/properties-list');
  };

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to.startsWith('/#')) return false;
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b ${
          isDark
            ? scrolled
              ? 'bg-[#21191E]/94 backdrop-blur-md border-[#49343D] shadow-[0_10px_30px_-20px_rgba(0,0,0,0.75)]'
              : 'bg-[#21191E]/82 backdrop-blur-sm border-[#49343D]/60'
            : scrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-[#E9D9D9] shadow-[0_10px_30px_-22px_rgba(48,37,42,0.14)]'
            : 'bg-[#F4E9E8]/85 backdrop-blur-sm border-[#E9D9D9]/80'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 transition-[height] duration-300 ${
            scrolled ? 'h-[62px]' : 'h-[72px]'
          }`}
        >
          {/* Start: Refined Brand Signature */}
          <Link to="/" aria-label="Mashi Home" className="shrink-0">
            <MashiLogo variant={isDark ? 'light' : 'dark'} compact />
          </Link>

          {/* Center: Airy Contemporary Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={(e) => handleNavClick(item.to, e)}
                  className={`group relative py-2 text-[13.5px] tracking-[0.01em] transition-colors duration-200 ${
                    active
                      ? 'text-[var(--accent)] font-semibold'
                      : 'text-[var(--ink-2)] font-medium hover:text-[var(--accent)]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--primary)] transition-transform duration-300 origin-center ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* End: Quiet Minimalist Utilities + Clean Hairline Divider + Editorial Auth */}
          <div className="hidden lg:flex items-center gap-1.5">
            {/* Quiet Borderless Icon Actions */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-label={t('بحث سريع عن عقار', 'Quick property search')}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'text-[var(--ink-2)] hover:bg-[var(--primary-soft)] hover:text-[var(--accent)]'
              }`}
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <Link
              to="/properties-list?saved=1"
              aria-label={t('المحفوظات', 'Saved residences')}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-2)] hover:bg-[var(--primary-soft)] hover:text-[var(--accent)] transition-colors"
            >
              <Heart className="h-4 w-4" />
              {favorites.length > 0 && (
                <span className="absolute top-1 end-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--primary)] px-1 text-[9.5px] font-bold text-[var(--primary-ink)]">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Quiet Language Switch */}
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t('Switch to English', 'التبديل إلى العربية')}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--ink-2)] hover:bg-[var(--primary-soft)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>{locale === 'ar' ? 'EN' : 'العربية'}</span>
            </button>

            {/* Minimal 3-Option Theme Selector (Light / Dark / System) */}
            <div ref={themeMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={themeMenuOpen}
                aria-label={t('اختيار وضع المظهر', 'Select color theme')}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
                  themeMenuOpen
                    ? 'bg-[var(--primary-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink-2)] hover:bg-[var(--primary-soft)] hover:text-[var(--accent)]'
                }`}
              >
                <span className="text-[var(--primary)]">{activeThemeOption.icon}</span>
                <span>{activeThemeOption.label}</span>
                <ChevronDown
                  className={`h-3 w-3 opacity-70 transition-transform duration-200 ${
                    themeMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {themeMenuOpen && (
                <div
                  role="menu"
                  aria-label={t('خيارات المظهر', 'Theme options')}
                  className="absolute end-0 mt-2.5 w-40 rounded-[6px] border border-[var(--border)] bg-[var(--card)] p-1.5 shadow-[var(--shadow-card)] animate-page-enter z-50"
                >
                  {themeOptions.map((opt) => {
                    const selected = preference === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          setPreference(opt.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-[4px] px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--primary-soft)] text-[var(--accent)] font-semibold'
                            : 'text-[var(--ink-2)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className={selected ? 'text-[var(--primary)]' : 'text-[var(--ink-2)]'}>
                            {opt.icon}
                          </span>
                          <span>{opt.label}</span>
                        </span>
                        {selected && <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Subtle Editorial Divider */}
            <span className="mx-1.5 h-5 w-px bg-[var(--border)]" aria-hidden="true" />

            {/* Clean Account Sign In & Refined Primary CTA */}
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-medium text-[var(--ink)] hover:text-[var(--primary)] transition-colors"
            >
              <User className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>{t('دخول', 'Sign In')}</span>
            </Link>

            <Link
              to="/register"
              className="btn-primary !rounded-full !py-2 !px-5 !text-[12.5px] ms-1"
            >
              {t('إنشاء حساب', 'Register')}
            </Link>
          </div>

          {/* Mobile Controls — Clean & Balanced */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={t('بحث', 'Search')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--primary-soft)] transition-colors cursor-pointer"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() =>
                setPreference(
                  preference === 'system' ? 'light' : preference === 'light' ? 'dark' : 'system'
                )
              }
              aria-label={t('تبديل المظهر: فاتح / داكن / النظام', 'Cycle theme: Light / Dark / System')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--primary)] cursor-pointer"
            >
              {activeThemeOption.icon}
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--ink)] cursor-pointer"
            >
              <span>{locale === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t('فتح القائمة', 'Open menu')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--canvas)] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Expandable Editorial Quick-Search Strip (Directly inside Header) */}
        {searchOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--card)] animate-page-enter">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-3.5">
              <form
                onSubmit={handleQuickSearchSubmit}
                className="flex flex-col md:flex-row md:items-center gap-3"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 h-4 w-4 text-[var(--primary)]" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={t(
                      'ابحث باسم الحي، المجمع، أو نوع الشقة (مثال: العليا، استديو، النرجس)...',
                      'Search by district, complex, or apartment type (e.g. Al Olaya, Studio)...'
                    )}
                    className="mashi-input !ps-10 !py-2.5 text-sm"
                  />
                </div>
                <button type="submit" className="btn-primary !py-2.5 !px-6 text-xs shrink-0">
                  <span>{t('عرض النتائج', 'Search Units')}</span>
                  <ArrowIcon className="h-3.5 w-3.5" />
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[var(--ink-2)] font-medium">
                  {t('أحياء شائعة:', 'Popular districts:')}
                </span>
                {DISTRICTS.slice(0, 5).map((d) => (
                  <Link
                    key={d.id}
                    to={`/properties-list?district_id=${d.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11.5px] font-medium text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {t(d.nameAr, d.nameEn)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Seamlessly Bonded Reading Progress Hairline (Zero Gap at Any Height) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        >
          <div
            className="h-full bg-[var(--primary)] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile Editorial Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-[#21191E]/65 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className="absolute inset-y-0 end-0 flex w-full max-w-[360px] flex-col bg-[var(--canvas)] text-[var(--ink)] shadow-2xl border-s border-[var(--border)] animate-page-enter"
            aria-label={t('القائمة الجانبية', 'Mobile navigation')}
          >
            <div className="flex h-[74px] items-center justify-between border-b border-[var(--border)] px-6 bg-[var(--card)]">
              <MashiLogo variant={isDark ? 'light' : 'dark'} compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t('إغلاق القائمة', 'Close menu')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] hover:border-[var(--primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-7 space-y-6">
              <div className="space-y-1">
                {navItems.map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={(e) => handleNavClick(item.to, e)}
                    className="flex items-baseline justify-between border-b border-[var(--border)] py-3.5 text-[var(--ink)] transition-colors hover:text-[var(--primary)]"
                  >
                    <span className="font-display text-xl font-semibold">{item.label}</span>
                    <span className="text-xs font-medium text-[var(--primary)]">0{idx + 1}</span>
                  </Link>
                ))}
              </div>

              {/* Explicit 3-Option Theme Selector inside Mobile Drawer */}
              <div className="space-y-2.5">
                <p className="eyebrow text-[var(--ink-2)]">{t('مظهر الموقع', 'Appearance')}</p>
                <div className="grid grid-cols-3 gap-2">
                  {themeOptions.map((opt) => {
                    const selected = preference === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreference(opt.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-[4px] border py-2 text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-ink)] font-semibold'
                            : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--primary)]'
                        }`}
                      >
                        {opt.icon}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[6px] border border-[var(--border)] bg-[var(--card)] p-4">
                <p className="eyebrow text-[var(--accent)]">{t('تواصل مباشر', 'Direct Concierge')}</p>
                <a
                  href="tel:+966555458305"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--primary)]"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-[var(--primary)]" />
                  <span>+966 55 545 8305</span>
                </a>
              </div>
            </nav>

            <div className="border-t border-[var(--border)] bg-[var(--card)] p-6 space-y-3">
              <Link
                to="/login"
                onClick={() => setDrawerOpen(false)}
                className="btn-outline-dark w-full"
              >
                {t('تسجيل الدخول', 'Sign In')}
              </Link>
              <Link
                to="/register"
                onClick={() => setDrawerOpen(false)}
                className="btn-primary w-full"
              >
                {t('إنشاء حساب جديد', 'Create Account')}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
