import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Heart,
  MapPin,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PropertyCard } from '../components/PropertyCard';
import { Reveal } from '../components/Motion';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { BUILDINGS, DISTRICTS, PROPERTIES } from '../data/mashiData';

export const PropertiesListPage: React.FC = () => {
  const { locale, isRtl, t } = useLanguage();
  const { favorites } = useFavorites();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const districtParam = searchParams.get('district_id') ?? '';
  const buildingParam = searchParams.get('building_id') ?? '';
  const classParam = searchParams.get('classification') ?? '';
  const statusParam = searchParams.get('status') ?? '';
  const minPriceParam = searchParams.get('min_price') ?? '';
  const maxPriceParam = searchParams.get('max_price') ?? '';
  const savedOnly = searchParams.get('saved') === '1';
  const viewTab = searchParams.get('view') === 'buildings' ? 'buildings' : 'units';
  const [sortBy, setSortBy] = useState<'available' | 'price_asc' | 'price_desc'>('available');

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    if (key === 'district_id' && value) {
      const b = BUILDINGS.find((item) => String(item.id) === next.get('building_id'));
      if (b && String(b.districtId) !== value) {
        next.delete('building_id');
      }
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => setSearchParams({}, { replace: true });

  const activeBuilding = useMemo(
    () => BUILDINGS.find((b) => String(b.id) === buildingParam),
    [buildingParam]
  );

  const activeDistrict = useMemo(
    () => DISTRICTS.find((d) => String(d.id) === districtParam),
    [districtParam]
  );

  const filteredBuildings = useMemo(
    () => BUILDINGS.filter((b) => (!districtParam || String(b.districtId) === districtParam)),
    [districtParam]
  );

  const filteredProperties = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (districtParam && String(p.districtId) !== districtParam) return false;
      if (buildingParam && String(p.buildingId) !== buildingParam) return false;
      if (classParam && p.classification !== classParam) return false;
      if (statusParam && p.status !== statusParam) return false;
      if (minPriceParam && p.monthlyPrice < Number(minPriceParam)) return false;
      if (maxPriceParam && p.monthlyPrice > Number(maxPriceParam)) return false;
      if (savedOnly && !favorites.includes(p.slug)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.monthlyPrice - b.monthlyPrice;
      if (sortBy === 'price_desc') return b.monthlyPrice - a.monthlyPrice;
      if (a.status !== b.status) return a.status === 'available' ? -1 : 1;
      return a.monthlyPrice - b.monthlyPrice;
    });
  }, [
    districtParam,
    buildingParam,
    classParam,
    statusParam,
    minPriceParam,
    maxPriceParam,
    savedOnly,
    favorites,
    sortBy,
  ]);

  const activeFilterCount = [
    districtParam,
    buildingParam,
    classParam,
    statusParam,
    minPriceParam,
    maxPriceParam,
    savedOnly ? '1' : '',
  ].filter(Boolean).length;

  return (
    <Layout darkHero>
      {/* Obsidian Couture Masthead */}
      <section className="obsidian-spotlight text-white pt-28 pb-10 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-[#E8C4C5]">
                {activeBuilding
                  ? t(`مشروع سكني · حي ${activeBuilding.districtAr}`, `RESIDENTIAL COMPLEX · ${activeBuilding.districtEn}`)
                  : activeDistrict
                  ? t(`حي ${activeDistrict.nameAr} · الرياض`, `${activeDistrict.nameEn} DISTRICT · RIYADH`)
                  : t('البحث الذكي · محفظة ماشي', 'SMART DISCOVERY · MASHI PORTFOLIO')}
              </p>
              <h1 className="font-display display-title text-3xl sm:text-5xl text-white mt-2">
                {activeBuilding
                  ? t(`شقق ${activeBuilding.nameAr}`, `${activeBuilding.nameEn} Residences`)
                  : activeDistrict
                  ? t(`شقق مفروشة في حي ${activeDistrict.nameAr}`, `Furnished Apartments in ${activeDistrict.nameEn}`)
                  : savedOnly
                  ? t('الوحدات المحفوظة', 'Saved Residences')
                  : t('استكشف مجموعتنا الفاخرة', 'Explore Our Luxury Collection')}
              </h1>
            </div>

            <div className="flex items-center gap-2 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => updateParam('view', '')}
                className={`px-4 py-2.5 text-xs font-bold border transition-colors cursor-pointer ${
                  viewTab === 'units'
                    ? 'bg-[#E8C4C5] text-[#21191E] border-[#E8C4C5]'
                    : 'border-white/25 text-white hover:border-[#E8C4C5]'
                }`}
              >
                {t(`الشقق (${filteredProperties.length})`, `Apartments (${filteredProperties.length})`)}
              </button>
              <button
                type="button"
                onClick={() => updateParam('view', 'buildings')}
                className={`px-4 py-2.5 text-xs font-bold border transition-colors cursor-pointer ${
                  viewTab === 'buildings'
                    ? 'bg-[#E8C4C5] text-[#21191E] border-[#E8C4C5]'
                    : 'border-white/25 text-white hover:border-[#E8C4C5]'
                }`}
              >
                {t(`المجمعات الـ ${filteredBuildings.length}`, `${filteredBuildings.length} Complexes`)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Adaptive Sticky Filter Bar */}
      <section className="theme-surface sticky top-[74px] z-30 bg-[var(--surface)]/96 backdrop-blur-md border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-3.5">
          {/* Mobile Compact Trigger Row */}
          <div className="flex lg:hidden items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 border border-white/20 bg-[#16161C] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#E8C4C5]" />
              <span>{t('تصفية النتائج', 'Filter')}</span>
              {activeFilterCount > 0 && (
                <span className="bg-[#E8C4C5] px-1.5 py-0.5 text-[10px] font-bold text-[#21191E]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              id="mobile-sort"
              name="sort"
              aria-label={t('الترتيب', 'Sort')}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'available' | 'price_asc' | 'price_desc')}
              className="mashi-input !w-auto py-2 px-3 text-xs"
            >
              <option value="available">{t('المتاحة أولاً', 'Available First')}</option>
              <option value="price_asc">{t('الأقل سعراً', 'Price: Low to High')}</option>
              <option value="price_desc">{t('الأعلى سعراً', 'Price: High to Low')}</option>
            </select>
          </div>

          {/* Desktop Single-Row Non-Wrapping Unclipped Filter Strip */}
          <div
            className={`${
              mobileFiltersOpen ? 'mt-4 grid grid-cols-1 sm:grid-cols-2' : 'hidden lg:flex lg:flex-nowrap'
            } gap-2 items-center`}
          >
            <select
              id="filter-district"
              name="district_id"
              aria-label={t('الحي', 'District')}
              value={districtParam}
              onChange={(e) => updateParam('district_id', e.target.value)}
              className="mashi-input py-2 px-3 text-xs lg:w-0 lg:flex-1 lg:min-w-[150px]"
            >
              <option value="">{t('جميع الأحياء (7)', 'All Districts (7)')}</option>
              {DISTRICTS.map((d) => (
                <option key={d.id} value={String(d.id)}>
                  {t(`${d.nameAr} (${d.unitCount})`, `${d.nameEn} (${d.unitCount})`)}
                </option>
              ))}
            </select>

            <select
              id="filter-building"
              name="building_id"
              aria-label={t('العمارة / المجمع', 'Building')}
              value={buildingParam}
              onChange={(e) => updateParam('building_id', e.target.value)}
              className="mashi-input py-2 px-3 text-xs lg:w-0 lg:flex-1 lg:min-w-[145px]"
            >
              <option value="">{t('كل المجمعات (11)', 'All Complexes (11)')}</option>
              {BUILDINGS.map((b) => (
                <option key={b.id} value={String(b.id)}>
                  {t(b.nameAr, b.nameEn)}
                </option>
              ))}
            </select>

            <select
              id="filter-classification"
              name="classification"
              aria-label={t('التصنيف', 'Classification')}
              value={classParam}
              onChange={(e) => updateParam('classification', e.target.value)}
              className="mashi-input py-2 px-3 text-xs lg:w-[142px] lg:shrink-0"
            >
              <option value="">{t('كل التصنيفات', 'All Types')}</option>
              <option value="studio">{t('استديو', 'Studio')}</option>
              <option value="room_hall">{t('غرفة وصالة', '1 Bed & Living')}</option>
              <option value="two_rooms">{t('غرفتين وصالة', '2 Beds & Living')}</option>
            </select>

            <select
              id="filter-status"
              name="status"
              aria-label={t('الحالة', 'Status')}
              value={statusParam}
              onChange={(e) => updateParam('status', e.target.value)}
              className="mashi-input py-2 px-3 text-xs lg:w-[132px] lg:shrink-0"
            >
              <option value="">{t('كل الحالات', 'All Statuses')}</option>
              <option value="available">{t('متاحة الآن', 'Available')}</option>
              <option value="rented">{t('مشغولة', 'Rented')}</option>
            </select>

            <div className="grid grid-cols-2 gap-2 lg:flex lg:items-center lg:shrink-0">
              <input
                id="filter-min-price"
                name="min_price"
                type="number"
                min={0}
                step={500}
                placeholder={t('أقل سعر', 'Min SAR')}
                value={minPriceParam}
                onChange={(e) => updateParam('min_price', e.target.value)}
                className="mashi-input py-2 px-2.5 text-xs lg:w-[96px]"
              />
              <input
                id="filter-max-price"
                name="max_price"
                type="number"
                min={0}
                step={500}
                placeholder={t('أعلى سعر', 'Max SAR')}
                value={maxPriceParam}
                onChange={(e) => updateParam('max_price', e.target.value)}
                className="mashi-input py-2 px-2.5 text-xs lg:w-[96px]"
              />
            </div>

            <div className="flex items-center gap-2 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => updateParam('saved', savedOnly ? '' : '1')}
                  title={t('المحفوظات فقط', 'Saved only')}
                  className={`inline-flex h-[36px] items-center justify-center gap-1.5 border px-2.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                    savedOnly
                      ? 'bg-[#E8C4C5] text-[#21191E] border-[#E8C4C5]'
                      : 'bg-[var(--card-elevated)] text-[var(--ink)] border-[var(--border-strong)] hover:border-[#E8C4C5]'
                  }`}
                >
                <Heart className={`h-3.5 w-3.5 ${savedOnly ? 'fill-[#21191E]' : 'text-[#E8C4C5]'}`} />
                <span>{favorites.length}</span>
              </button>

              <select
                id="filter-sort"
                name="sort"
                aria-label={t('الترتيب', 'Sort')}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'available' | 'price_asc' | 'price_desc')}
                className="hidden lg:block mashi-input py-2 px-2.5 text-xs lg:w-[144px]"
              >
                <option value="available">{t('المتاحة أولاً', 'Available First')}</option>
                <option value="price_asc">{t('الأقل سعراً', 'Lowest Price')}</option>
                <option value="price_desc">{t('الأعلى سعراً', 'Highest Price')}</option>
              </select>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  aria-label={t('مسح الفلاتر', 'Clear filters')}
                  className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center border border-white/20 bg-[#16161C] text-white hover:border-[#E8C4C5] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-12 overflow-x-clip">
        {activeBuilding && (
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E8C4C5]/30 bg-[#30232A] overflow-hidden">
            <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto lg:h-[260px] bg-[#21191E]">
              <img
                src={activeBuilding.image}
                alt={t(activeBuilding.nameAr, activeBuilding.nameEn)}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C4C5]">
                    <MapPin className="h-3.5 w-3.5" />
                    {t(
                      `حي ${activeBuilding.districtAr} · ${activeBuilding.streetAr}`,
                      `${activeBuilding.districtEn} · ${activeBuilding.streetEn}`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateParam('building_id', '')}
                    className="inline-flex items-center gap-1 text-xs text-[#C2AEB4] hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>{t('عرض كل المجمعات', 'All Complexes')}</span>
                  </button>
                </div>
                <h2 className="font-display text-3xl text-white">
                  {t(activeBuilding.nameAr, activeBuilding.nameEn)} —{' '}
                  <span className="text-[#E8C4C5]">
                    {t(`${activeBuilding.totalUnits} وحدة مسجلة`, `${activeBuilding.totalUnits} Listed Units`)}
                  </span>
                </h2>
                <p className="text-sm leading-relaxed text-[#C2AEB4]">
                  {t(activeBuilding.descriptionAr, activeBuilding.descriptionEn)}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {(locale === 'ar' ? activeBuilding.highlightsAr : activeBuilding.highlightsEn).map(
                    (h) => (
                      <span
                        key={h}
                        className="border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#F7EEEE]"
                      >
                        {h}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeDistrict && !activeBuilding && (
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E8C4C5]/25 bg-[#30232A] p-6 sm:p-8 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="eyebrow text-[#E8C4C5]">
                  {t(activeDistrict.regionAr, activeDistrict.regionEn)}
                </span>
                <span className="text-xs text-[#848492]">
                  · {t(`${activeDistrict.unitCount} وحدة في ${activeDistrict.buildingCount} مجمع`, `${activeDistrict.unitCount} units across ${activeDistrict.buildingCount} complex(es)`)}
                </span>
              </div>
              <h2 className="font-display text-3xl text-white">
                {t(`حي ${activeDistrict.nameAr}`, `${activeDistrict.nameEn} District`)}
              </h2>
              <p className="text-sm text-[#C2AEB4]">
                {t(activeDistrict.summaryAr, activeDistrict.summaryEn)}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
              {(locale === 'ar' ? activeDistrict.landmarksAr : activeDistrict.landmarksEn).map((lm) => (
                <span key={lm} className="bg-white/[0.04] border border-white/12 px-3 py-1.5 text-xs text-[#F7EEEE]">
                  {lm}
                </span>
              ))}
            </div>
          </div>
        )}

        {viewTab === 'units' ? (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4 text-xs text-[var(--ink-2)]">
              <p>
                {t(
                  `عرض ${filteredProperties.length} وحدة ممثِّلة وموثَّقة من أصل 190 شقة فعلية في محفظة ماشي (نموذج تصميمي تفاعلي).`,
                  `Showing ${filteredProperties.length} verified representative units out of Mashi’s 190 live apartments (interactive design concept).`
                )}
              </p>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="font-semibold text-[#E8C4C5] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  {t('إعادة ضبط الفلاتر', 'Reset All Filters')}
                </button>
              )}
            </div>

            {filteredProperties.length === 0 ? (
              <div className="border border-white/10 bg-[#30232A] p-14 text-center space-y-4">
                <p className="font-display text-3xl text-white">
                  {t('لا توجد وحدات مطابقة لخيارات البحث الحالية', 'No Residences Match Your Current Filters')}
                </p>
                <p className="text-sm text-[#C2AEB4]">
                  {t(
                    'جرّب توسيع نطاق السعر أو اختيار حي آخر من أحياء الرياض السبعة.',
                    'Try widening your price range or selecting another of Riyadh’s 7 districts.'
                  )}
                </p>
                <button type="button" onClick={clearAllFilters} className="btn-gold text-xs">
                  {t('عرض جميع الوحدات', 'Show All Residences')}
                </button>
              </div>
            ) : (
              <div className="spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProperties.map((property, idx) => {
                  const rowIndex = Math.floor(idx / 3);
                  return (
                    <Reveal
                      key={property.slug}
                      delay={(idx % 3) * 95}
                      direction={rowIndex % 2 === 0 ? 'right' : 'left'}
                      once={false}
                      className="spotlight-grid-item h-full"
                    >
                      <PropertyCard property={property} />
                    </Reveal>
                  );
                })}
              </div>
            )}

            {!activeBuilding && !savedOnly && (
              <section className="pt-10 border-t border-white/10 space-y-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow text-[#E8C4C5]">{t('العمارات المتاحة', 'MANAGED BUILDINGS')}</p>
                    <h2 className="font-display text-3xl text-white mt-1">
                      {t('تصفح حسب المجمع السكني (11 عمارة)', 'Browse by Residential Building (11 Complexes)')}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateParam('view', 'buildings')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C4C5] hover:text-white cursor-pointer"
                  >
                    <span>{t('عرض تفصيلي لكل المجمعات', 'Full Complexes Directory')}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {filteredBuildings.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => updateParam('building_id', String(b.id))}
                      className="luxury-card group text-start border border-white/10 bg-[#30232A] overflow-hidden cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#21191E]">
                        <img
                          src={b.image}
                          alt={t(b.nameAr, b.nameEn)}
                          loading="lazy"
                          className="editorial-img h-full w-full object-cover"
                        />
                        <span className="absolute bottom-2.5 start-2.5 bg-black/85 border border-[#E8C4C5]/40 px-2.5 py-0.5 text-[10.5px] font-bold text-[#E8C4C5]">
                          {t(`${b.totalUnits} وحدة`, `${b.totalUnits} units`)}
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="text-[11px] font-bold text-[#E8C4C5]">
                          {t(b.districtAr, b.districtEn)}
                        </p>
                        <h3 className="font-display text-xl text-white mt-0.5 group-hover:text-[#E8C4C5]">
                          {t(b.nameAr, b.nameEn)}
                        </h3>
                        <p className="mt-1 text-[11px] text-[#848492] line-clamp-1">
                          {t(b.streetAr, b.streetEn)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <p className="text-sm text-[#C2AEB4]">
                {t(
                  `العمارات والمجمعات السكنية المُدارة بالكامل بواسطة شركة ماشي (${filteredBuildings.length} مجمعاً)`,
                  `Residential buildings fully operated by Mashi across Riyadh (${filteredBuildings.length} complexes)`
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredBuildings.map((building) => (
                <article
                  key={building.id}
                  className="luxury-card group grid grid-cols-1 sm:grid-cols-12 border border-white/10 bg-[#30232A] overflow-hidden"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:h-[290px] bg-[#21191E] overflow-hidden">
                    <img
                      src={building.image}
                      alt={t(building.nameAr, building.nameEn)}
                      loading="lazy"
                      className="editorial-img h-full w-full object-cover"
                    />
                    <span className="absolute top-3 start-3 bg-black/85 border border-[#E8C4C5]/40 px-2.5 py-1 text-[11px] font-bold text-[#E8C4C5]">
                      {t(`${building.totalUnits} شقة`, `${building.totalUnits} Apartments`)}
                    </span>
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-[#E8C4C5]">
                        {t(
                          `حي ${building.districtAr} · ${building.streetAr}`,
                          `${building.districtEn} · ${building.streetEn}`
                        )}
                      </p>
                      <h3 className="font-display text-2xl text-white">
                        {t(building.nameAr, building.nameEn)}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#C2AEB4] line-clamp-3">
                        {t(building.descriptionAr, building.descriptionEn)}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {(locale === 'ar' ? building.highlightsAr : building.highlightsEn).map(
                          (hl) => (
                            <span
                              key={hl}
                              className="bg-white/[0.04] border border-white/12 px-2 py-0.5 text-[10.5px] text-[#F7EEEE]"
                            >
                              {hl}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          const next = new URLSearchParams();
                          next.set('building_id', String(building.id));
                          setSearchParams(next);
                        }}
                        className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#E8C4C5] cursor-pointer"
                      >
                        <Building2 className="h-4 w-4 text-[#E8C4C5]" />
                        <span>{t('عرض الوحدات المتاحة', 'View Available Units')}</span>
                        <ArrowIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};
