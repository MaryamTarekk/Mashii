import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Camera,
  Heart,
  MapPin,
  ShieldCheck,
  Sofa,
  Sparkles,
} from 'lucide-react';
import { Property, formatClassification, formatPrice } from '../data/mashiData';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';

interface PropertyCardProps {
  property: Property;
  variant?: 'grid' | 'spotlight';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, variant = 'grid' }) => {
  const { locale, isRtl, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [popping, setPopping] = useState(false);
  const [hoverPhotoIdx, setHoverPhotoIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const saved = isFavorite(property.slug);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const isAvailable = property.status === 'available';

  const photos =
    property.gallery && property.gallery.length > 1
      ? property.gallery.slice(0, 5)
      : [property.mainImage];

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFavorite(property.slug);
    setPopping(true);
    window.setTimeout(() => setPopping(false), 360);
  };

  const handleImageScrub = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (photos.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    let ratio = (e.clientX - rect.left) / rect.width;
    if (isRtl) ratio = 1 - ratio;
    const idx = Math.min(photos.length - 1, Math.max(0, Math.floor(ratio * photos.length)));
    if (idx !== hoverPhotoIdx) setHoverPhotoIdx(idx);
  };

  if (variant === 'spotlight') {
    return (
      <article className="luxury-card theme-surface group grid grid-cols-1 lg:grid-cols-12 border border-[var(--border)] bg-[var(--card)] overflow-hidden relative rounded-[6px]">
        <Link
          to={`/properties/${property.slug}`}
          className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[460px] overflow-hidden bg-[#21191E] block"
        >
          <img
            src={property.mainImage}
            alt={t(property.titleAr, property.titleEn)}
            className="editorial-img h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#21191E]/75 via-[#21191E]/10 to-transparent" />

          <div className="absolute top-5 start-5 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1 text-[11px] font-semibold backdrop-blur-xs border ${
                isAvailable
                  ? 'bg-[#532E3A]/90 text-[#F7EEEE] border-[#E8C4C5]/35'
                  : 'bg-[#21191E]/88 text-[#C2AEB4] border-[#49343D]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isAvailable ? 'bg-[#E8C4C5]' : 'bg-[#C2AEB4]'
                }`}
              />
              {isAvailable ? t('متاحة الآن', 'Available Now') : t('مشغولة', 'Rented')}
            </span>
            <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#21191E]/80 border border-[#E8C4C5]/30 px-2.5 py-1 text-[11px] font-medium text-[#F7EEEE]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D18B91]" />
              {t('موثق · إيجار', 'Ejar Verified')}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSave}
            aria-label={t('حفظ العقار', 'Save property')}
            className={`absolute top-5 end-5 flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#21191E]/72 border border-[#F7EEEE]/25 text-[#F7EEEE] transition-colors hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white cursor-pointer ${
              popping ? 'animate-heart-pop' : ''
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-[#E8C4C5] text-[#E8C4C5]' : ''}`} />
          </button>

          <div className="absolute bottom-5 start-5 end-5 flex items-center justify-between text-[#F7EEEE]">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium">
              <MapPin className="h-3.5 w-3.5 text-[#E8C4C5]" />
              {t(`الرياض · حي ${property.districtAr}`, `Riyadh · ${property.districtEn}`)}
            </span>
            <span className="rounded-[4px] bg-[#532E3A]/90 border border-[#E8C4C5]/30 px-3 py-1 text-[11px] text-[#F7EEEE] font-medium">
              {t('اختيار المحرر', 'Editor’s Spotlight')}
            </span>
          </div>
        </Link>

        <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 bg-[var(--card)]">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
              <span className="eyebrow text-[var(--primary)]">
                {t(property.buildingNameAr, property.buildingNameEn)}
              </span>
              <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3 py-0.5 text-xs font-medium text-[var(--ink-2)]">
                {formatClassification(property.classification, locale)}
              </span>
            </div>

            <Link to={`/properties/${property.slug}`} className="block">
              <h3 className="font-display display-title text-2xl sm:text-3xl text-[var(--accent)] group-hover:text-[var(--primary)] transition-colors">
                {t(property.titleAr, property.titleEn)}
              </h3>
            </Link>

            <p className="text-sm leading-relaxed text-[var(--ink-2)] line-clamp-3">
              {t(property.descriptionAr, property.descriptionEn)}
            </p>

            <div className="grid grid-cols-3 gap-3 border-y border-[var(--border)] py-4 text-xs bg-[var(--surface)] px-3 rounded-[4px]">
              <div className="flex items-center gap-2 text-[var(--ink)] font-medium">
                <BedDouble className="h-4 w-4 text-[var(--primary)]" />
                <span>
                  {property.classification === 'studio'
                    ? t('استديو', 'Studio')
                    : t(`${property.rooms} غرفة`, `${property.rooms} Bed`)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[var(--ink)] font-medium">
                <Sofa className="h-4 w-4 text-[var(--primary)]" />
                <span>
                  {property.halls > 0
                    ? t(`${property.halls} صالة`, `${property.halls} Living`)
                    : t('مفتوحة', 'Open Plan')}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[var(--ink)] font-medium">
                <Bath className="h-4 w-4 text-[var(--primary)]" />
                <span>{t(`${property.bathrooms} حمام`, `${property.bathrooms} Bath`)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium text-[var(--ink-2)]">
                {t('الإيجار الشهري', 'Monthly Rent')}
              </p>
              <p className="font-display text-3xl font-semibold text-[var(--accent)] mt-0.5">
                {formatPrice(property.monthlyPrice, locale)}
                <span className="font-ui text-xs font-normal text-[var(--ink-2)]">
                  {' '}
                  / {t('شهرياً', 'mo')}
                </span>
              </p>
            </div>

            <Link to={`/properties/${property.slug}`} className="btn-primary text-xs">
              <span>{t('استعراض الوحدة', 'Explore Residence')}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoverPhotoIdx(0);
      }}
      className="luxury-card theme-surface group flex h-full flex-col border border-[var(--border)] bg-[var(--card)] overflow-hidden relative rounded-[6px]"
    >
      {/* Subtle Dusty Rose bottom hover rule */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--primary)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center z-20"
      />

      {/* Interactive Hover-Scrub Multi-Photo Frame */}
      <Link
        to={`/properties/${property.slug}`}
        onMouseMove={handleImageScrub}
        className="relative aspect-[16/11] overflow-hidden bg-[#21191E] block"
      >
        {photos.map((src, idx) => (
          <img
            key={`${property.slug}-img-${idx}`}
            src={src}
            alt={idx === 0 ? t(property.titleAr, property.titleEn) : ''}
            loading={idx === 0 ? 'lazy' : 'eager'}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
              idx === hoverPhotoIdx
                ? 'opacity-100 scale-100 group-hover:scale-[1.05]'
                : 'opacity-0 scale-100 pointer-events-none'
            }`}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21191E]/76 via-[#21191E]/8 to-[#21191E]/22" />

        {photos.length > 1 && (
          <div
            className={`pointer-events-none absolute inset-x-3.5 top-2.5 z-10 flex gap-1 transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {photos.map((_, idx) => (
              <span
                key={idx}
                className={`h-[2px] flex-1 rounded-full transition-all duration-200 ${
                  idx === hoverPhotoIdx ? 'bg-[#E8C4C5]' : 'bg-[#F7EEEE]/35'
                }`}
              />
            ))}
          </div>
        )}

        {/* Top Row Badges */}
        <div className="absolute top-4 start-3.5 flex items-center gap-1.5 z-10">
          <span
            className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs border ${
              isAvailable
                ? 'bg-[#532E3A]/90 text-[#F7EEEE] border-[#E8C4C5]/35'
                : 'bg-[#21191E]/88 text-[#C2AEB4] border-[#49343D]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAvailable ? 'bg-[#E8C4C5]' : 'bg-[#C2AEB4]'
              }`}
            />
            {isAvailable ? t('متاحة', 'Available') : t('مشغولة', 'Rented')}
          </span>

          {photos.length > 1 && (
            <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#21191E]/75 border border-[#F7EEEE]/18 px-2 py-1 text-[10px] font-medium text-[#F7EEEE] backdrop-blur-xs">
              <Camera className="h-3 w-3 text-[#E8C4C5]" />
              <span>{photos.length}</span>
            </span>
          )}
        </div>

        {/* Save Heart */}
        <button
          type="button"
          onClick={handleSave}
          aria-label={t('حفظ في المفضلة', 'Save to favorites')}
          className={`absolute top-4 end-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#21191E]/72 border border-[#F7EEEE]/20 text-[#F7EEEE] backdrop-blur-xs transition-colors duration-200 hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white cursor-pointer ${
            popping ? 'animate-heart-pop' : ''
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-[#E8C4C5] text-[#E8C4C5]' : ''}`} />
        </button>

        {/* Subtle Editorial Preview Prompt on Hover */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-11 z-10 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#532E3A]/95 px-3.5 py-1.5 text-[11px] font-medium text-[#F7EEEE] translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Sparkles className="h-3 w-3 text-[#E8C4C5]" />
            <span>
              {photos.length > 1
                ? t('حرّك لاستعراض الغرف · افتح الوحدة', 'Scrub Rooms · Open Unit')
                : t('استعراض تفاصيل الشقة', 'Inspect Residence')}
            </span>
          </span>
        </div>

        {/* Bottom District & Type Row */}
        <div className="absolute bottom-3 start-3.5 end-3.5 z-10 flex items-center justify-between text-[11.5px] text-[#F7EEEE]">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5 text-[#E8C4C5]" />
            {t(`الرياض · ${property.districtAr}`, `Riyadh · ${property.districtEn}`)}
          </span>
          <span className="rounded-[4px] bg-[#21191E]/80 border border-[#E8C4C5]/30 px-2.5 py-0.5 text-[10.5px] text-[#F7EEEE] font-medium">
            {formatClassification(property.classification, locale)}
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-[var(--primary)]">
              {t(property.buildingNameAr, property.buildingNameEn)}
            </p>
            <span className="h-[1px] w-7 bg-[var(--secondary)] transition-all duration-300 group-hover:w-11 group-hover:bg-[var(--primary)]" />
          </div>

          <Link to={`/properties/${property.slug}`} className="block">
            <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--ink)] leading-snug group-hover:text-[var(--accent)] transition-colors duration-200 line-clamp-2">
              {t(property.titleAr, property.titleEn)}
            </h3>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11.5px] text-[var(--ink-2)]">
            <span className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5">
              <BedDouble className="h-3.5 w-3.5 text-[var(--primary)]" />
              {property.classification === 'studio'
                ? t('استديو', 'Studio')
                : t(`${property.rooms} غرف`, `${property.rooms} Bed`)}
            </span>
            {property.halls > 0 && (
              <span className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5">
                <Sofa className="h-3.5 w-3.5 text-[var(--primary)]" />
                {t(`${property.halls} صالة`, `${property.halls} Living`)}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5">
              <Bath className="h-3.5 w-3.5 text-[var(--primary)]" />
              {t(`${property.bathrooms} حمام`, `${property.bathrooms} Bath`)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
          <div>
            <p className="font-display text-xl font-semibold text-[var(--accent)] leading-none">
              {formatPrice(property.monthlyPrice, locale)}
            </p>
            <p className="mt-1 text-[10.5px] text-[var(--ink-2)]">{t('إيجار شهري', 'Monthly Rent')}</p>
          </div>

          <Link
            to={`/properties/${property.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] hover:text-[var(--primary)] transition-colors"
          >
            <span>{t('التفاصيل', 'Details')}</span>
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-transparent transition-all duration-200 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-ink)]">
              <ArrowIcon className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
};
