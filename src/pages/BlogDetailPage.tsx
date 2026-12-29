import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_ARTICLES, PROPERTIES, formatPrice } from '../data/mashiData';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { locale, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const article = useMemo(
    () => BLOG_ARTICLES.find((a) => a.slugEn === slug || a.slugAr === slug) ?? BLOG_ARTICLES[0],
    [slug]
  );

  const relatedArticles = useMemo(
    () => BLOG_ARTICLES.filter((a) => a.slugEn !== article.slugEn).slice(0, 3),
    [article.slugEn]
  );

  const availableUnits = useMemo(
    () => PROPERTIES.filter((p) => p.status === 'available').slice(0, 3),
    []
  );

  return (
    <Layout darkHero>
      <article className="pt-24 pb-14">
        <header className="mx-auto max-w-[920px] px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#848492]">
            <Link to="/" className="hover:text-[#E8C4C5]">{t('الرئيسية', 'Home')}</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#E8C4C5]">{t('مجلة ماشي', 'Mashi Journal')}</Link>
            <span>/</span>
            <span className="text-[#E8C4C5] font-semibold">
              {t(article.categoryAr, article.categoryEn)}
            </span>
          </nav>

          <h1 className="font-display display-title text-2xl sm:text-4xl text-white">
            {t(article.titleAr, article.titleEn)}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-[#C2AEB4]">
            {t(article.excerptAr, article.excerptEn)}
          </p>

          <div className="flex flex-wrap items-center gap-5 border-y border-white/10 py-4 text-xs text-[#C2AEB4]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#E8C4C5]" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#E8C4C5]" />
              {t(article.dateAr, article.dateEn)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E8C4C5]" />
              {t(article.readTimeAr, article.readTimeEn)}
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-[1080px] px-5 sm:px-8 mt-7">
          <div className="aspect-[16/9] overflow-hidden border border-white/12 bg-[#30232A]">
            <img
              src={article.coverImage}
              alt={t(article.titleAr, article.titleEn)}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mx-auto max-w-[1080px] px-5 sm:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-7">
            {article.sections.map((section) => (
              <section key={section.headingEn} className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl text-white">
                  {t(section.headingAr, section.headingEn)}
                </h2>
                {(locale === 'ar' ? section.paragraphsAr : section.paragraphsEn).map((para, idx) => (
                  <p key={idx} className="text-base leading-[1.85] text-[#D0D0D8]">
                    {para}
                  </p>
                ))}
                {(locale === 'ar' ? section.bulletsAr : section.bulletsEn) && (
                  <ul className="space-y-3 border-s-2 border-[#E8C4C5] ps-5 py-1">
                    {(locale === 'ar' ? section.bulletsAr! : section.bulletsEn!).map((bullet) => (
                      <li key={bullet} className="text-sm sm:text-base leading-relaxed text-[#D0D0D8]">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="obsidian-spotlight text-white border border-[#E8C4C5]/35 p-8 space-y-4">
              <p className="eyebrow text-[#E8C4C5]">{t('خطوتك القادمة مع ماشي', 'YOUR NEXT STEP WITH MASHI')}</p>
              <h3 className="font-display text-3xl text-white">
                {t('هل تبحث عن شقة مفروشة جاهزة للسكن في الرياض؟', 'Looking for a Move-In Ready Furnished Apartment in Riyadh?')}
              </h3>
              <p className="text-sm text-[#C2AEB4]">
                {t(
                  'تصفح وحداتنا المتاحة الآن في العليا والعارض والنرجس والعريجاء مع عقود إيجار موثقة ومعاينة فورية.',
                  'Explore immediately available units across Al Olaya, Al Arid, Al Narjis, and West Al Uraija with official Ejar contracts.'
                )}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/properties-list?status=available" className="btn-gold text-xs">
                  <span>{t('استعراض الوحدات المتاحة', 'Browse Available Units')}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-outline-light text-xs">
                  {t('تواصل مع مستشار عقاري', 'Speak to an Advisor')}
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-6">
            <div className="border border-white/12 bg-[#30232A] p-6 space-y-5">
              <div>
                <p className="eyebrow text-[#E8C4C5]">{t('متاح الآن في ماشي', 'AVAILABLE NOW ON MASHI')}</p>
                <h3 className="font-display text-2xl text-white mt-1">
                  {t('وحدات جاهزة للمعاينة', 'Residences Ready for Viewing')}
                </h3>
              </div>
              <div className="divide-y divide-white/10">
                {availableUnits.map((unit) => (
                  <Link
                    key={unit.slug}
                    to={`/properties/${unit.slug}`}
                    className="group flex gap-3.5 py-4 first:pt-0 last:pb-0"
                  >
                    <img
                      src={unit.mainImage}
                      alt={t(unit.titleAr, unit.titleEn)}
                      className="h-16 w-20 object-cover shrink-0 bg-[#21191E]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white group-hover:text-[#E8C4C5] line-clamp-2">
                        {t(unit.titleAr, unit.titleEn)}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#E8C4C5]">
                        {formatPrice(unit.monthlyPrice, locale)} / {t('شهرياً', 'mo')}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="mx-auto max-w-[1080px] px-5 sm:px-8 mt-14 pt-10 border-t border-white/10">
          <h2 className="font-display text-3xl text-white mb-8">
            {t('مقالات ذات صلة', 'Related Articles')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slugEn}
                to={`/blog/${rel.slugEn}`}
                className="luxury-card group border border-white/10 bg-[#30232A] overflow-hidden"
              >
                <div className="aspect-[16/10] bg-[#21191E] overflow-hidden">
                  <img
                    src={rel.coverImage}
                    alt={t(rel.titleAr, rel.titleEn)}
                    loading="lazy"
                    className="editorial-img h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold text-[#E8C4C5]">
                    {t(rel.categoryAr, rel.categoryEn)}
                  </span>
                  <h3 className="font-display text-xl text-white group-hover:text-[#E8C4C5] line-clamp-2">
                    {t(rel.titleAr, rel.titleEn)}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </Layout>
  );
};
