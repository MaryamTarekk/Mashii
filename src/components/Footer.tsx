import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { MashiLogo } from './MashiLogo';
import { Reveal } from './Motion';
import { SplitPillLink } from './Luxury3D';
import { CONTACT_INFO } from '../data/mashiData';

export const Footer: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const footerRef = useRef<HTMLElement | null>(null);
  const unveilRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 30, active: false });
  const [revealProgress, setRevealProgress] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateReveal = () => {
      const el = unveilRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const visiblePx = Math.max(0, Math.min(rect.height, vh - rect.top));
      const p = rect.height > 0 ? Math.min(1, Math.max(0, visiblePx / rect.height)) : 1;
      setRevealProgress(p);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateReveal);
    };

    updateReveal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const aboutLinks = [
    { to: '/p/story', ar: 'قصتنا', en: 'Our Story' },
    { to: '/p/team', ar: 'فريقنا ورؤيتنا', en: 'Our Team & Vision' },
    { to: '/properties-list', ar: 'العقارات والمجمعات', en: 'Properties & Complexes' },
    { to: '/neighborhoods', ar: 'أحياء الرياض', en: 'Riyadh Neighborhoods' },
    { to: '/blog', ar: 'مدونة ماشي', en: 'Mashi Journal' },
    { to: '/p/jobs', ar: 'الوظائف', en: 'Careers' },
  ];

  const supportLinks = [
    { to: '/contact', ar: 'اتصل بنا', en: 'Contact Us' },
    { to: '/p/faqs', ar: 'الأسئلة الشائعة', en: 'FAQs' },
    { to: '/p/help', ar: 'مركز المساعدة', en: 'Help Center' },
    { to: '/p/resources', ar: 'الموارد والأدلة', en: 'Resources' },
    { to: '/p/terms', ar: 'شروط الخدمة والخصوصية', en: 'Terms & Privacy Policy' },
    { to: '/sitemap', ar: 'خريطة الموقع', en: 'Sitemap' },
    { to: '/delete-account', ar: 'حذف الحساب', en: 'Delete Account' },
  ];

  const socials = [
    { label: t('إنستغرام', 'Instagram'), href: 'https://instagram.com/' },
    { label: t('إكس (تويتر)', 'X (Twitter)'), href: 'https://x.com/' },
    { label: t('تيك توك', 'TikTok'), href: 'https://tiktok.com/' },
    { label: t('فيسبوك', 'Facebook'), href: 'https://facebook.com/' },
  ];

  const wordmarkScale = 0.92 + revealProgress * 0.08;
  const wordmarkY = (1 - revealProgress) * -22;
  const wordmarkOpacity = 0.28 + revealProgress * 0.72;

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#21191E] text-[#F7EEEE]' : 'bg-[#F4E9E8] text-[#30252A]'
      }`}
    >
      {/* UPPER CURTAIN LAYER (z-20): Glides smoothly over the sticky editorial wordmark */}
      <div
        className={`relative z-20 border-t border-b rounded-b-[16px] sm:rounded-b-[24px] overflow-hidden transition-colors duration-300 ${
          isDark
            ? 'bg-[#30232A] border-[#49343D] shadow-[0_24px_55px_rgba(12,8,10,0.65)]'
            : 'bg-[#FFFFFF] border-[#E9D9D9] shadow-[0_22px_50px_rgba(48,37,42,0.08)]'
        }`}
      >
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-11 sm:pt-14 pb-10">
          {/* Top Monumental CTA Banner + Back-to-Top */}
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)]">
              <div className="space-y-2 max-w-2xl">
                <p className="eyebrow text-[var(--primary)]">
                  {t('تجربة السكن الفاخر في الرياض', 'ELEVATED RIYADH LIVING')}
                </p>
                <h2 className="font-editorial display-title text-2xl sm:text-3xl lg:text-[2.25rem] text-[var(--accent)]">
                  {t('هل تبحث عن شقتك المفروشة القادمة؟', 'Ready for Your Next Riyadh Address?')}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <SplitPillLink
                  to="/contact"
                  label={t('تواصل مع مستشار ماشي', 'Speak With an Advisor')}
                  variant="primary"
                />
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label={t('العودة إلى الأعلى', 'Back to top')}
                  className="group inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--accent)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-ink)] cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Main 4-Column Architectural Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-7 pt-9">
            {/* Column 1 — Brand Narrative & Direct Lines */}
            <Reveal delay={40} className="lg:col-span-4 space-y-6">
              <MashiLogo variant={isDark ? 'light' : 'dark'} showTagline />
              <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-2)]">
                {t(
                  'ارتقِ بأسلوب حياتك مع مجموعتنا الحصرية من الشقق المفروشة والمجمعات السكنية المدارة باحترافية في أرقى أحياء الرياض.',
                  'Elevate your lifestyle with our exclusive collection of professionally managed, fully furnished apartments across Riyadh’s premier neighborhoods.'
                )}
              </p>

              <div className="space-y-2.5 pt-1 text-sm text-[var(--ink)]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[var(--primary)] shrink-0" />
                  <span>{t(CONTACT_INFO.addressAr, CONTACT_INFO.addressEn)}</span>
                </div>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group flex items-center gap-2.5 hover:text-[var(--primary)] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--primary)] shrink-0" />
                  <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="group flex items-center gap-2.5 hover:text-[var(--primary)] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[var(--primary)] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </Reveal>

            {/* Column 2 — About Us */}
            <Reveal delay={80} className="lg:col-span-2 space-y-4">
              <h3 className="eyebrow text-[var(--accent)]">{t('عن الشركة', 'About Mashi')}</h3>
              <ul className="space-y-2.5 text-sm text-[var(--ink-2)]">
                {aboutLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-0 hover:gap-2 transition-all duration-200 hover:text-[var(--accent)]"
                    >
                      <span className="h-[1.5px] w-0 bg-[var(--primary)] transition-all duration-200 group-hover:w-3" />
                      <span>{t(item.ar, item.en)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Column 3 — Support & Legal */}
            <Reveal delay={120} className="lg:col-span-3 space-y-4">
              <h3 className="eyebrow text-[var(--accent)]">{t('الدعم والمعلومات', 'Support & Legal')}</h3>
              <ul className="space-y-2.5 text-sm text-[var(--ink-2)]">
                {supportLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-0 hover:gap-2 transition-all duration-200 hover:text-[var(--accent)]"
                    >
                      <span className="h-[1.5px] w-0 bg-[var(--primary)] transition-all duration-200 group-hover:w-3" />
                      <span>{t(item.ar, item.en)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Column 4 — Connect, Alerts & WhatsApp */}
            <Reveal delay={160} className="lg:col-span-3 space-y-5">
              <h3 className="eyebrow text-[var(--accent)]">{t('تواصل معنا', 'Connect & Alerts')}</h3>

              {subscribed ? (
                <div className="flex items-center gap-2.5 rounded-[4px] border border-[var(--primary)]/40 bg-[var(--primary-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--accent)] animate-hero-up">
                  <CheckCircle2 className="h-4 w-4 text-[var(--primary)] shrink-0" />
                  <span>{t('تم تسجيل بريدك لتنبيهات الوحدات المتاحة', 'Subscribed to availability alerts')}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative">
                  <input
                    id="footer-newsletter"
                    name="newsletter_email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('بريدك لتنبيهات الشقق المتاحة...', 'Email for new unit alerts...')}
                    className="w-full rounded-[4px] border border-[var(--border)] bg-[var(--canvas)] py-2.5 ps-4 pe-12 text-xs text-[var(--ink)] placeholder:text-[var(--ink-2)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label={t('اشترك', 'Subscribe')}
                    className="absolute top-1/2 end-1.5 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-[4px] bg-[var(--primary)] text-[var(--primary-ink)] hover:bg-[var(--primary-hover)] transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary w-full text-xs"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('تواصل فوري عبر واتساب', 'Instant WhatsApp Chat')}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex items-center justify-between overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)] transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--accent)]"
                  >
                    <span>{social.label}</span>
                    <ArrowIcon className="h-3.5 w-3.5 text-[var(--primary)] transition-transform duration-200 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* STICKY EDITORIAL WORDMARK UNDERLAY */}
      <div
        ref={unveilRef}
        className={`sticky bottom-0 z-10 -mt-5 pt-7 pb-5 transition-colors duration-300 ${
          isDark ? 'bg-[#21191E]' : 'bg-[#F4E9E8]'
        }`}
      >
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div aria-hidden="true" className="py-2 sm:py-3 select-none text-center">
            <p
              className={`font-editorial select-none whitespace-nowrap ${
                isRtl ? 'font-semibold tracking-normal' : 'font-semibold tracking-[0.12em] uppercase'
              }`}
              style={{
                fontSize: isRtl ? 'clamp(2.2rem, 6.8vw, 5.2rem)' : 'clamp(1.8rem, 5.4vw, 4.6rem)',
                lineHeight: isRtl ? 1.32 : 1.15,
                paddingBlock: '0.06em',
                color: isDark ? '#E8C4C5' : '#532E3A',
                opacity: wordmarkOpacity * (isDark ? 0.85 : 0.9),
                transform: `translate3d(${((spot.x - 50) * -0.1).toFixed(1)}px, ${wordmarkY.toFixed(1)}px, 0) scale(${wordmarkScale.toFixed(3)})`,
                willChange: 'transform, opacity',
              }}
            >
              {t('ماشي العقارية', 'MASHI REALTY')}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4 text-xs text-[var(--ink-2)] sm:flex-row sm:items-center sm:justify-between">
            <p>
              {t(
                '© 2026 شركة ماشي للتسويق العقاري — حقوق الطبع والنشر لمالكها ماشي فقط.',
                '© 2026 Mashi Real Estate Marketing — All rights reserved.'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/sitemap" className="hover:text-[var(--primary)] transition-colors">
                {t('خريطة الموقع', 'Sitemap')}
              </Link>
              <span className="opacity-35">·</span>
              <Link to="/p/terms" className="hover:text-[var(--primary)] transition-colors">
                {t('الخصوصية والشروط', 'Privacy & Terms')}
              </Link>
              <span className="opacity-35">·</span>
              <span className="text-[var(--accent)] font-medium">
                {t('الرياض · المملكة العربية السعودية', 'Riyadh · Saudi Arabia')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
