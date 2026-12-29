import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, MapPin } from 'lucide-react';
import { Layout } from '../components/Layout';
import { Reveal } from '../components/Motion';
import { useLanguage } from '../context/LanguageContext';
import { BUILDINGS, DISTRICTS, formatPrice } from '../data/mashiData';

export const NeighborhoodsPage: React.FC = () => {
  const { locale, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <Layout darkHero>
      <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-3">
            <p className="eyebrow text-[#E8C4C5]">
              {t('دليل أحياء الرياض · 7 مواقع مختارة', 'RIYADH NEIGHBORHOOD ATLAS · 7 CURATED DISTRICTS')}
            </p>
            <h1 className="font-display display-title text-3xl sm:text-4xl lg:text-[2.6rem] text-white">
              {t('أحياء الرياض في محفظة ماشي', 'Riyadh Districts in Mashi’s Portfolio')}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#C2AEB4]">
              {t(
                'نختار مواقع مجمعاتنا السكنية بعناية فائقة لتضعك على بُعد دقائق من محطات مترو الرياض، المراكز المالية، المدن الطبية، وأرقى الوجهات الترفيهية.',
                'Each of our 11 managed residential complexes is positioned for effortless daily connectivity—minutes from Riyadh Metro stations, KAFD, medical cities, and premier lifestyle destinations.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-7">
        {DISTRICTS.map((district, index) => {
          const districtBuildings = BUILDINGS.filter((b) => b.districtId === district.id);
          const isReversed = index % 2 === 1;

          return (
            <Reveal key={district.id} delay={60}>
              <article className="luxury-card grid grid-cols-1 lg:grid-cols-12 border border-white/12 bg-[#30232A] overflow-hidden rounded-[6px]">
                <div
                  className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:h-[310px] bg-[#21191E] overflow-hidden ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={district.image}
                    alt={t(district.nameAr, district.nameEn)}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#21191E]/85 via-transparent to-transparent" />
                  <div className="absolute top-5 start-5 bg-black/85 border border-[#E8C4C5]/45 px-3 py-1 text-xs font-bold text-[#E8C4C5]">
                    0{index + 1} · {t(district.regionAr, district.regionEn)}
                  </div>
                  <div className="absolute bottom-5 start-5 end-5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] text-[#E8C4C5]">{t('تبدأ الأسعار من', 'Starting from')}</p>
                      <p className="font-display text-2xl font-bold text-[#E8C4C5]">
                        {formatPrice(district.startingPrice, locale)}
                        <span className="font-ui text-xs font-normal text-white/80">
                          {' '}
                          / {t('شهرياً', 'mo')}
                        </span>
                      </p>
                    </div>
                    <span className="border border-white/25 bg-black/75 px-3 py-1 text-xs">
                      {t(`${district.unitCount} وحدة سكنية`, `${district.unitCount} Residences`)}
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C4C5]">
                        <MapPin className="h-3.5 w-3.5" />
                        {t(`الرياض · ${district.regionAr}`, `Riyadh · ${district.regionEn}`)}
                      </span>
                      <span className="text-xs text-[#848492]">
                        {t(
                          `${district.buildingCount} مجمع سكني مُدار`,
                          `${district.buildingCount} Managed Complex(es)`
                        )}
                      </span>
                    </div>

                    <h2 className="font-display display-title text-2xl sm:text-3xl text-white">
                      {t(`حي ${district.nameAr}`, `${district.nameEn} District`)}
                    </h2>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#C2AEB4]">
                      {t(district.summaryAr, district.summaryEn)}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {(locale === 'ar' ? district.landmarksAr : district.landmarksEn).map((lm) => (
                        <span
                          key={lm}
                          className="border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-[#F7EEEE]"
                        >
                          {lm}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <p className="text-[11px] font-semibold text-[#848492] mb-2">
                        {t('مجمعات ماشي في هذا الحي:', 'Mashi Complexes in this District:')}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {districtBuildings.map((b) => (
                          <Link
                            key={b.id}
                            to={`/properties-list?building_id=${b.id}`}
                            className="inline-flex items-center gap-1.5 border border-[#E8C4C5]/40 bg-[#E8C4C5]/10 px-3 py-1.5 text-xs font-semibold text-[#E8C4C5] hover:bg-[#E8C4C5] hover:text-[#21191E] transition-colors"
                          >
                            <Building2 className="h-3.5 w-3.5" />
                            <span>{t(`${b.nameAr} (${b.totalUnits})`, `${b.nameEn} (${b.totalUnits})`)}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={`/properties-list?district_id=${district.id}`}
                      className="btn-gold text-xs"
                    >
                      <span>
                        {t(`استكشف شقق حي ${district.nameAr}`, `Explore ${district.nameEn} Apartments`)}
                      </span>
                      <ArrowIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </Layout>
  );
};
