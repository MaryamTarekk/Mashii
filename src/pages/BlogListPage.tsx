import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/mashiData';

export const BlogListPage: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((a) => {
      if (category !== 'all' && a.categoryId !== category) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${a.titleAr} ${a.titleEn} ${a.excerptAr} ${a.excerptEn} ${a.categoryAr} ${a.categoryEn}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [category, query]);

  const leadArticle = filteredArticles[0];
  const restArticles = filteredArticles.slice(1);

  const renderCard = (article: (typeof BLOG_ARTICLES)[number], wide = false) => (
    <Link
      key={article.slugEn}
      to={`/blog/${article.slugEn}`}
      className="luxury-card group flex flex-col border border-white/10 bg-[#30232A] overflow-hidden"
    >
      <div className={`relative ${wide ? 'aspect-[16/9]' : 'aspect-[16/10]'} bg-[#21191E] overflow-hidden`}>
        <img
          src={article.coverImage}
          alt={t(article.titleAr, article.titleEn)}
          loading="lazy"
          className="editorial-img h-full w-full object-cover"
        />
        <span className="absolute top-3.5 start-3.5 bg-black/85 border border-[#E8C4C5]/40 px-2.5 py-1 text-[11px] font-bold text-[#E8C4C5]">
          {t(article.categoryAr, article.categoryEn)}
        </span>
      </div>
      <div className={`flex flex-1 flex-col justify-between ${wide ? 'p-7' : 'p-6'}`}>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] text-[#848492]">
            <span>{t(article.dateAr, article.dateEn)}</span>
            <span>·</span>
            <span>{t(article.readTimeAr, article.readTimeEn)}</span>
          </div>
          <h3
            className={`font-display ${wide ? 'text-2xl sm:text-3xl' : 'text-2xl'} text-white leading-snug group-hover:text-[#E8C4C5] transition-colors`}
          >
            {t(article.titleAr, article.titleEn)}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#C2AEB4] line-clamp-3">
            {t(article.excerptAr, article.excerptEn)}
          </p>
        </div>
        <span className="mt-5 pt-4 border-t border-white/10 inline-flex items-center justify-between text-xs font-bold text-white group-hover:text-[#E8C4C5]">
          <span>{t('اقرأ المزيد', 'Read Article')}</span>
          <ArrowIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );

  return (
    <Layout darkHero>
      <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="eyebrow text-[#E8C4C5]">{t('مجلة ماشي العقارية', 'MASHI JOURNAL')}</p>
              <h1 className="font-display display-title text-3xl sm:text-4xl lg:text-[2.6rem] text-white">
                {t('أفكار ورؤى لخطوتك السكنية القادمة', 'Ideas for Your Next Move in Riyadh')}
              </h1>
              <p className="text-sm sm:text-base text-[#C2AEB4] max-w-2xl">
                {t(
                  'أدلة عملية موثوقة حول استئجار الشقق المفروشة، عقود إيجار، ومقارنات أحياء الرياض (251 مقالاً باللغتين العربية والإنجليزية).',
                  'Practical, ground-level guides on furnished monthly living, Ejar contracts, and Riyadh neighborhood comparisons (251 bilingual articles).'
                )}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <Search className="absolute top-1/2 start-4 -translate-y-1/2 h-4 w-4 text-[#E8C4C5]" />
                <input
                  id="journal-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('ابحث في مقالات ماشي (مثال: المطبخ، العارض، إيجار)...', 'Search Mashi Journal (e.g., kitchen, Al Arid, Ejar)...')}
                  className="mashi-input ps-11"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E8C4C5] text-[#21191E] border-[#E8C4C5]'
                      : 'border-white/20 text-[#F7EEEE] hover:border-[#E8C4C5] hover:text-white'
                  }`}
                >
                  {t(cat.labelAr, cat.labelEn)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14">
        {filteredArticles.length === 0 ? (
          <div className="border border-white/10 bg-[#30232A] p-14 text-center space-y-3">
            <h2 className="font-display text-3xl text-white">
              {t('لم يتم العثور على مقالات مطابقة', 'No Matching Articles Found')}
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="btn-gold text-xs"
            >
              {t('عرض جميع المقالات', 'View All Articles')}
            </button>
          </div>
        ) : (
          <div className="space-y-9">
            {leadArticle && (
              <Link
                to={`/blog/${leadArticle.slugEn}`}
                className="luxury-card group grid grid-cols-1 lg:grid-cols-12 border border-white/12 bg-[#30232A] overflow-hidden rounded-[6px]"
              >
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:h-[340px] bg-[#21191E] overflow-hidden">
                  <img
                    src={leadArticle.coverImage}
                    alt={t(leadArticle.titleAr, leadArticle.titleEn)}
                    className="editorial-img h-full w-full object-cover"
                  />
                  <span className="absolute top-5 start-5 bg-black/85 border border-[#E8C4C5]/45 px-3 py-1 text-xs font-bold text-[#E8C4C5]">
                    {t('مقال رئيسي · ' + leadArticle.categoryAr, 'FEATURED · ' + leadArticle.categoryEn)}
                  </span>
                </div>
                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs text-[#848492]">
                      <span>{t(leadArticle.dateAr, leadArticle.dateEn)}</span>
                      <span>·</span>
                      <span>{t(leadArticle.readTimeAr, leadArticle.readTimeEn)}</span>
                    </div>
                    <h2 className="font-display display-title text-2xl sm:text-4xl text-white group-hover:text-[#E8C4C5] transition-colors">
                      {t(leadArticle.titleAr, leadArticle.titleEn)}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#C2AEB4]">
                      {t(leadArticle.excerptAr, leadArticle.excerptEn)}
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-[#E8C4C5]">
                    <span>{t('قراءة المقال كاملاً', 'Read Full Article')}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )}

            {restArticles.length > 0 && (
              <div className="space-y-8">
                {restArticles.length === 5 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {restArticles.slice(0, 2).map((a) => renderCard(a, true))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {restArticles.slice(2).map((a) => renderCard(a, false))}
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {restArticles.map((a) => renderCard(a, false))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#848492]">
              <p>
                {t(
                  'عرض 6 مقالات مختارة من أرشيف مجلة ماشي (251 مقالاً منشوراً على الموقع الفعلي).',
                  'Displaying 6 curated articles from Mashi Journal’s live archive of 251 bilingual articles.'
                )}
              </p>
              <div className="flex items-center gap-1.5">
                <span className="border border-white/15 px-3 py-1.5 opacity-50">
                  {t('السابق', 'Previous')}
                </span>
                <span className="bg-[#E8C4C5] text-[#21191E] px-3 py-1.5 font-bold">1</span>
                <span className="border border-white/15 px-3 py-1.5 text-white">2</span>
                <span className="px-2">…</span>
                <span className="border border-white/15 px-3 py-1.5 text-white">28</span>
                <span className="border border-white/15 px-3 py-1.5 text-white">
                  {t('التالي', 'Next')}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
};
