import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
  Sofa,
  X,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PropertyCard } from '../components/PropertyCard';
import { ViewingModal } from '../components/ViewingModal';
import { Reveal } from '../components/Motion';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import {
  BUILDINGS,
  PROPERTIES,
  formatClassification,
  formatPrice,
} from '../data/mashiData';

export const PropertyDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { locale, isRtl, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();

  const property = useMemo(
    () => PROPERTIES.find((p) => p.slug === slug) ?? PROPERTIES[0],
    [slug]
  );
  const building = useMemo(
    () => BUILDINGS.find((b) => b.id === property.buildingId),
    [property.buildingId]
  );

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [viewingOpen, setViewingOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const photos = property.gallery.length > 0 ? property.gallery : [property.mainImage];
  const currentPhoto = photos[activePhotoIdx] ?? photos[0];
  const isAvailable = property.status === 'available';
  const saved = isFavorite(property.slug);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const alternativeUnits = useMemo(() => {
    const others = PROPERTIES.filter((p) => p.slug !== property.slug);
    const availableFirst = [
      ...others.filter((p) => p.status === 'available' && p.districtId === property.districtId),
      ...others.filter((p) => p.status === 'available' && p.districtId !== property.districtId),
      ...others.filter((p) => p.status !== 'available'),
    ];
    return availableFirst.slice(0, 3);
  }, [property.slug, property.districtId]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2400);
    }
  };

  return (
    <Layout darkHero hasMobileStickyBar>
      {/* Top Breadcrumb & Title Header */}
      <section className="obsidian-panel-band pt-28 pb-7 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#848492] mb-4">
            <Link to="/" className="hover:text-[#E8C4C5]">{t('الرئيسية', 'Home')}</Link>
            <span>/</span>
            <Link to="/properties-list" className="hover:text-[#E8C4C5]">{t('العقارات', 'Properties')}</Link>
            <span>/</span>
            <Link
              to={`/properties-list?district_id=${property.districtId}`}
              className="hover:text-[#E8C4C5]"
            >
              {t(`حي ${property.districtAr}`, property.districtEn)}
            </Link>
            <span>/</span>
            <span className="text-white font-medium">
              {t(property.buildingNameAr, property.buildingNameEn)}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 text-xs font-bold border ${
                    isAvailable
                      ? 'bg-[#21191E] text-[#E8C4C5] border-[#E8C4C5]/60'
                      : 'bg-[#3B2A33] text-[#C2AEB4] border-white/20'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isAvailable ? 'bg-[#E8C4C5]' : 'bg-[#848492]'
                    }`}
                  />
                  {isAvailable ? t('متاحة للإيجار الآن', 'Available Now') : t('مشغولة حالياً', 'Currently Rented')}
                </span>
                <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#E8C4C5]/12 border border-[#E8C4C5]/35 px-2.5 py-1 text-xs font-semibold text-[#E8C4C5]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t('عقد موثق عبر إيجار', 'Ejar Documented Lease')}
                </span>
                <span className="border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-[#F7EEEE]">
                  {formatClassification(property.classification, locale)}
                </span>
              </div>

              <h1 className="font-display display-title text-3xl sm:text-4xl lg:text-5xl text-white">
                {t(property.titleAr, property.titleEn)}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-[#C2AEB4]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#E8C4C5]" />
                  {t(
                    `الرياض · حي ${property.districtAr}${building ? ` · ${building.streetAr}` : ''}`,
                    `Riyadh · ${property.districtEn}${building ? ` · ${building.streetEn}` : ''}`
                  )}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#16161C] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#E8C4C5] cursor-pointer"
              >
                {copiedShare ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>{t('تم نسخ الرابط', 'Link Copied')}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-[#E8C4C5]" />
                    <span>{t('مشاركة', 'Share')}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(property.slug)}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  saved
                    ? 'border-[#E8C4C5] bg-[#E8C4C5] text-[#21191E]'
                    : 'border-white/20 bg-[#16161C] text-white hover:border-[#E8C4C5]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-[#21191E]' : 'text-[#E8C4C5]'}`} />
                <span>{saved ? t('محفوظة', 'Saved') : t('حفظ', 'Save')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main 8 / 4 Architectural Split */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-10 lg:py-14 pb-28 lg:pb-16">
        {!isAvailable && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#F87171]/30 bg-[#261214]/70 px-6 py-4">
            <div className="text-sm text-[#FECACA]">
              <strong className="font-semibold text-white">
                {t('هذه الوحدة مؤجرة حالياً:', 'This residence is currently occupied:')}
              </strong>{' '}
              {t(
                'يمكنك الاستفسار عن موعد إتاحتها القادم أو استعراض الوحدات المتاحة فوراً في الأسفل.',
                'You may inquire about upcoming availability or explore immediately available Mashi residences below.'
              )}
            </div>
            <a
              href="#alternatives"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C4C5] hover:underline shrink-0"
            >
              <span>{t('عرض البدائل المتاحة', 'View Available Alternatives')}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT 8 COLUMNS */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <div className="relative aspect-[16/10] bg-[#0B0B0F] border border-white/12 overflow-hidden group">
                <img
                  src={currentPhoto}
                  alt={t(property.titleAr, property.titleEn)}
                  className="h-full w-full object-contain bg-[#0B0B0F]"
                />

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={t('عرض الصورة بالحجم الكامل', 'View fullscreen photo')}
                  className="absolute top-4 end-4 inline-flex items-center gap-1.5 bg-black/80 border border-white/25 px-3 py-2 text-xs text-white hover:border-[#E8C4C5] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#E8C4C5]" />
                  <span>{t('تكبير الصور', 'Fullscreen')}</span>
                </button>

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)
                      }
                      aria-label={t('الصورة السابقة', 'Previous image')}
                      className="absolute top-1/2 start-4 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-black/75 text-white border border-white/25 hover:border-[#E8C4C5] cursor-pointer"
                    >
                      {isRtl ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePhotoIdx((prev) => (prev + 1) % photos.length)}
                      aria-label={t('الصورة التالية', 'Next image')}
                      className="absolute top-1/2 end-4 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-black/75 text-white border border-white/25 hover:border-[#E8C4C5] cursor-pointer"
                    >
                      {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </button>
                    <span
                      dir="ltr"
                      className="absolute bottom-4 start-4 bg-black/85 border border-[#E8C4C5]/40 px-3 py-1 text-xs font-semibold text-[#E8C4C5]"
                    >
                      {activePhotoIdx + 1} / {photos.length}
                    </span>
                  </>
                )}
              </div>

              {photos.length > 1 && (
                <div className="grid grid-cols-5 gap-2.5">
                  {photos.map((url, idx) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                        idx === activePhotoIdx
                          ? 'border-[#E8C4C5] ring-1 ring-[#E8C4C5]'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={url} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Specifications Ledger */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-s border-white/10 bg-[#30232A]">
              <div className="border-e border-b border-white/10 p-5">
                <BedDouble className="h-4 w-4 text-[#E8C4C5] mb-2" />
                <p className="text-[11px] text-[#848492]">{t('التصنيف / الغرف', 'Layout')}</p>
                <p className="font-semibold text-sm text-white mt-0.5">
                  {property.classification === 'studio'
                    ? t('استديو مفروش', 'Furnished Studio')
                    : t(`${property.rooms} غرفة نوم`, `${property.rooms} Bedroom(s)`)}
                </p>
              </div>
              <div className="border-e border-b border-white/10 p-5">
                <Sofa className="h-4 w-4 text-[#E8C4C5] mb-2" />
                <p className="text-[11px] text-[#848492]">{t('الصالة', 'Living Area')}</p>
                <p className="font-semibold text-sm text-white mt-0.5">
                  {property.halls > 0
                    ? t(`${property.halls} صالة معيشة`, `${property.halls} Living Room`)
                    : t('تصميم استديو مفتوح', 'Open Studio Plan')}
                </p>
              </div>
              <div className="border-e border-b border-white/10 p-5">
                <Bath className="h-4 w-4 text-[#E8C4C5] mb-2" />
                <p className="text-[11px] text-[#848492]">{t('دورات المياه', 'Bathrooms')}</p>
                <p className="font-semibold text-sm text-white mt-0.5">
                  {t(`${property.bathrooms} حمام`, `${property.bathrooms} Bathroom(s)`)}
                </p>
              </div>
              <div className="border-e border-b border-white/10 p-5">
                <ShieldCheck className="h-4 w-4 text-[#E8C4C5] mb-2" />
                <p className="text-[11px] text-[#848492]">{t('التوثيق', 'Contract')}</p>
                <p className="font-semibold text-sm text-white mt-0.5">
                  {t('منصة إيجار الرسمية', 'Official Ejar')}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="eyebrow text-[#E8C4C5]">{t('وصف الوحدة', 'RESIDENCE OVERVIEW')}</p>
              <h2 className="font-display text-3xl text-white">
                {t('تفاصيل السكن والتجهيزات', 'Living Experience & Specifications')}
              </h2>
              <p className="text-base leading-relaxed text-[#C2AEB4]">
                {t(property.descriptionAr, property.descriptionEn)}
              </p>
            </div>

            <div className="border-t border-white/10 pt-8 space-y-5">
              <h3 className="font-display text-2xl text-white">
                {t('المرافق والتجهيزات المشمولة', 'Included Amenities & Features')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {(locale === 'ar' ? property.amenitiesAr : property.amenitiesEn).map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 border border-white/10 bg-[#30232A] px-4 py-3 text-sm text-[#E4E4EC]"
                  >
                    <Check className="h-4 w-4 text-[#E8C4C5] shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-2xl text-white">
                  {t('الموقع والقرب من أبرز معالم الرياض', 'Location & Riyadh Connectivity')}
                </h3>
                {property.googleMapsLink && (
                  <a
                    href={property.googleMapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C4C5] hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{t('فتح الموقع على خرائط قوقل', 'Open on Google Maps')}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(locale === 'ar' ? property.distancesAr : property.distancesEn).map((dist) => (
                  <div
                    key={dist}
                    className="flex items-center gap-2.5 border border-white/10 bg-[#30232A] px-4 py-3 text-sm text-[#F7EEEE]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E8C4C5] shrink-0" />
                    <span>{dist}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: Sticky Pricing Ledger */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-6">
            <div className="border border-[#E8C4C5]/35 bg-[#30232A]">
              <div className="obsidian-spotlight p-6 text-white border-b border-white/10">
                <p className="eyebrow text-[#E8C4C5]">{t('الأسعار وخيارات الإيجار', 'LEASING RATES')}</p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-[#E8C4C5]">
                    {formatPrice(property.monthlyPrice, locale)}
                  </span>
                  <span className="text-xs text-[#C2AEB4]">/ {t('شهرياً', 'per month')}</span>
                </div>
              </div>

              <div className="divide-y divide-white/10 px-6">
                <div className="flex items-center justify-between py-4 text-sm">
                  <span className="text-[#C2AEB4]">{t('إيجار شهري', 'Monthly Lease')}</span>
                  <span className="font-semibold text-white">
                    {formatPrice(property.monthlyPrice, locale)}
                  </span>
                </div>
                {property.semiAnnualPrice && (
                  <div className="flex items-center justify-between py-4 text-sm">
                    <span className="text-[#C2AEB4]">{t('إيجار نصف سنوي', 'Semi-Annual (6 mo)')}</span>
                    <span className="font-semibold text-white">
                      {formatPrice(property.semiAnnualPrice, locale)}
                    </span>
                  </div>
                )}
                {property.annualPrice && (
                  <div className="flex items-center justify-between py-4 text-sm">
                    <span className="text-[#C2AEB4]">{t('إيجار سنوي', 'Annual (12 mo)')}</span>
                    <span className="font-bold text-[#E8C4C5]">
                      {formatPrice(property.annualPrice, locale)}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 pt-2 space-y-3">
                <button
                  type="button"
                  onClick={() => setViewingOpen(true)}
                  className="btn-gold w-full"
                >
                  <Calendar className="h-4 w-4" />
                  <span>
                    {isAvailable
                      ? t('حجز موعد معاينة', 'Schedule a Viewing')
                      : t('استفسر عن التوفر القادم', 'Inquire Next Availability')}
                  </span>
                </button>

                <a
                  href={`https://wa.me/966555458305?text=${encodeURIComponent(
                    t(
                      `مرحباً ماشي، أرغب بالاستفسار عن: ${property.titleAr}`,
                      `Hello Mashi, I would like to inquire about: ${property.titleEn}`
                    )
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-obsidian w-full"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8C4C5]" />
                  <span>{t('تواصل فوري عبر واتساب', 'Instant WhatsApp Inquiry')}</span>
                </a>
              </div>

              <div className="border-t border-white/10 bg-[#0D0D12] p-6 space-y-3 text-xs">
                <p className="font-semibold text-white">
                  {t('للمعاينة المباشرة التواصل مع:', 'Direct Viewing Contacts:')}
                </p>
                <div className="space-y-2">
                  <a
                    href={`tel:${property.supervisorPhone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-between border border-white/12 bg-[#16161C] px-3.5 py-2.5 hover:border-[#E8C4C5]"
                  >
                    <span className="text-[#C2AEB4]">{t('مشرف / حارس العمارة', 'Building Supervisor')}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white" dir="ltr">
                      <Phone className="h-3.5 w-3.5 text-[#E8C4C5]" />
                      {property.supervisorPhone}
                    </span>
                  </a>
                  <a
                    href="tel:+966555458305"
                    className="flex items-center justify-between border border-white/12 bg-[#16161C] px-3.5 py-2.5 hover:border-[#E8C4C5]"
                  >
                    <span className="text-[#C2AEB4]">{t('الإدارة (في حال عدم الرد)', 'Management Desk')}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white" dir="ltr">
                      <Phone className="h-3.5 w-3.5 text-[#E8C4C5]" />
                      {property.fallbackPhone}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {building && (
              <Link
                to={`/properties-list?building_id=${building.id}`}
                className="group block border border-white/12 bg-[#30232A] p-5 hover:border-[#E8C4C5] transition-colors"
              >
                <p className="eyebrow text-[#E8C4C5]">{t('المجمع السكني', 'PARENT COMPLEX')}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-2xl text-white group-hover:text-[#E8C4C5]">
                      {t(building.nameAr, building.nameEn)}
                    </h4>
                    <p className="text-xs text-[#848492]">
                      {t(`${building.totalUnits} شقة في حي ${building.districtAr}`, `${building.totalUnits} apartments in ${building.districtEn}`)}
                    </p>
                  </div>
                  <ArrowIcon className="h-4 w-4 text-[#E8C4C5]" />
                </div>
              </Link>
            )}
          </aside>
        </div>

        <section id="alternatives" className="mt-20 border-t border-white/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow text-[#E8C4C5]">{t('خيارات مقترحة', 'RECOMMENDED ALTERNATIVES')}</p>
              <h2 className="font-display text-3xl sm:text-4xl text-white mt-1">
                {t('وحدات أخرى متاحة للسكن الفوري', 'Other Residences Ready for Move-In')}
              </h2>
            </div>
            <Link to="/properties-list?status=available" className="btn-outline-light text-xs">
              <span>{t('عرض كل الوحدات المتاحة', 'View All Available Units')}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {alternativeUnits.map((unit, idx) => (
              <Reveal key={unit.slug} delay={idx * 90} className="h-full">
                <PropertyCard property={unit} />
              </Reveal>
            ))}
          </div>
        </section>
      </section>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden bg-[#0A0A0E]/96 backdrop-blur-md border-t border-[#E8C4C5]/30 px-4 py-3">
        <div className="flex items-center justify-between gap-2.5">
          <div className="text-white">
            <p className="font-display text-xl font-bold text-[#E8C4C5] leading-none">
              {formatPrice(property.monthlyPrice, locale)}
            </p>
            <p className="text-[10px] text-[#C2AEB4] mt-0.5">{t('شهرياً', 'monthly')}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="tel:+966555458305"
              aria-label={t('اتصال', 'Call')}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white"
            >
              <Phone className="h-4 w-4 text-[#E8C4C5]" />
            </a>
            <button
              type="button"
              onClick={() => setViewingOpen(true)}
              className="btn-gold !py-2.5 !px-4 !text-xs"
            >
              {t('حجز معاينة', 'Book Viewing')}
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-black/96 p-4 sm:p-8">
          <div className="flex items-center justify-between text-white pb-4">
            <span className="text-xs text-[#E8C4C5]">
              {activePhotoIdx + 1} / {photos.length} — {t(property.titleAr, property.titleEn)}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:border-[#E8C4C5] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center overflow-hidden">
            <img src={currentPhoto} alt="" className="max-h-full max-w-full object-contain" />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)
                  }
                  className="absolute start-2 sm:start-6 flex h-12 w-12 items-center justify-center bg-black/80 border border-white/25 text-white hover:border-[#E8C4C5] cursor-pointer"
                >
                  {isRtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhotoIdx((prev) => (prev + 1) % photos.length)}
                  className="absolute end-2 sm:end-6 flex h-12 w-12 items-center justify-center bg-black/80 border border-white/25 text-white hover:border-[#E8C4C5] cursor-pointer"
                >
                  {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <ViewingModal
        open={viewingOpen}
        onClose={() => setViewingOpen(false)}
        propertyTitle={t(property.titleAr, property.titleEn)}
      />
    </Layout>
  );
};
