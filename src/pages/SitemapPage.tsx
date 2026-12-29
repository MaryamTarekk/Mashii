import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_ARTICLES, BUILDINGS, DISTRICTS, PROPERTIES } from '../data/mashiData';

export const SitemapPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Layout darkHero>
      <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-[#E8C4C5]">{t('دليل صفحات الموقع', 'COMPLETE SITE DIRECTORY')}</p>
          <h1 className="font-display display-title text-3xl sm:text-4xl mt-1.5 text-white">
            {t('خريطة الموقع', 'Sitemap')}
          </h1>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 border-t border-s border-white/12">
            {[
              { n: '190', ar: 'عقار مسجل', en: 'Listed Properties' },
              { n: '11', ar: 'مجمع وعمارة', en: 'Residential Buildings' },
              { n: '7', ar: 'أحياء في الرياض', en: 'Riyadh Districts' },
              { n: '502', ar: 'مقال (عربي / إنجليزي)', en: 'Bilingual Articles' },
            ].map((item) => (
              <div key={item.en} className="border-e border-b border-white/12 bg-[#30232A]/70 p-5">
                <p className="font-display text-3xl text-[#E8C4C5] font-bold">{item.n}</p>
                <p className="text-xs text-[#C2AEB4] mt-1">{t(item.ar, item.en)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="border border-white/12 bg-[#30232A] p-7 space-y-4">
            <h2 className="font-display text-2xl text-white border-b border-white/10 pb-3">
              {t('الصفحات الرئيسية', 'Core Pages')}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C2AEB4]">
              <li><Link to="/" className="hover:text-[#E8C4C5]">{t('الرئيسية', 'Homepage')}</Link></li>
              <li><Link to="/properties-list" className="hover:text-[#E8C4C5]">{t('قائمة العقارات والمجمعات', 'Properties & Complexes')}</Link></li>
              <li><Link to="/neighborhoods" className="hover:text-[#E8C4C5]">{t('أحياء الرياض السبعة', 'Riyadh Neighborhoods')}</Link></li>
              <li><Link to="/blog" className="hover:text-[#E8C4C5]">{t('مجلة ماشي (المدونة)', 'Mashi Journal (Blog)')}</Link></li>
              <li><Link to="/contact" className="hover:text-[#E8C4C5]">{t('تواصل معنا', 'Contact Us')}</Link></li>
              <li><Link to="/login" className="hover:text-[#E8C4C5]">{t('تسجيل الدخول', 'Sign In')}</Link></li>
              <li><Link to="/register" className="hover:text-[#E8C4C5]">{t('إنشاء حساب جديد', 'Register')}</Link></li>
              <li><Link to="/delete-account" className="hover:text-[#E8C4C5]">{t('طلب حذف الحساب', 'Delete Account Request')}</Link></li>
            </ul>
          </div>

          <div className="border border-white/12 bg-[#30232A] p-7 space-y-4">
            <h2 className="font-display text-2xl text-white border-b border-white/10 pb-3">
              {t('صفحات المعلومات (7)', 'Information Pages (7)')}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C2AEB4]">
              <li><Link to="/p/story" className="hover:text-[#E8C4C5]">{t('قصتنا', 'Our Story')}</Link></li>
              <li><Link to="/p/team" className="hover:text-[#E8C4C5]">{t('فريقنا ورؤيتنا', 'Our Team & Vision')}</Link></li>
              <li><Link to="/p/faqs" className="hover:text-[#E8C4C5]">{t('الأسئلة الشائعة', 'FAQs')}</Link></li>
              <li><Link to="/p/help" className="hover:text-[#E8C4C5]">{t('مركز المساعدة', 'Help Center')}</Link></li>
              <li><Link to="/p/resources" className="hover:text-[#E8C4C5]">{t('الموارد', 'Resources')}</Link></li>
              <li><Link to="/p/jobs" className="hover:text-[#E8C4C5]">{t('الوظائف', 'Careers')}</Link></li>
              <li><Link to="/p/terms" className="hover:text-[#E8C4C5]">{t('شروط الخدمة والخصوصية', 'Terms & Privacy Policy')}</Link></li>
            </ul>
          </div>

          <div className="border border-white/12 bg-[#30232A] p-7 space-y-4">
            <h2 className="font-display text-2xl text-white border-b border-white/10 pb-3">
              {t('أحياء الرياض (7)', 'Riyadh Districts (7)')}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C2AEB4]">
              {DISTRICTS.map((d) => (
                <li key={d.id} className="flex items-center justify-between">
                  <Link to={`/properties-list?district_id=${d.id}`} className="hover:text-[#E8C4C5]">
                    {t(`حي ${d.nameAr}`, d.nameEn)}
                  </Link>
                  <span className="text-xs text-[#848492]">
                    {t(`${d.unitCount} وحدة`, `${d.unitCount} units`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-white/12 bg-[#30232A] p-7 space-y-4">
          <h2 className="font-display text-2xl text-white border-b border-white/10 pb-3">
            {t('المجمعات السكنية الـ 11', 'All 11 Managed Residential Complexes')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-[#F7EEEE]">
            {BUILDINGS.map((b) => (
              <Link
                key={b.id}
                to={`/properties-list?building_id=${b.id}`}
                className="flex items-center justify-between border border-white/10 bg-[#0D0D12] px-4 py-3 hover:border-[#E8C4C5] hover:text-[#E8C4C5]"
              >
                <span>{t(b.nameAr, b.nameEn)}</span>
                <span className="text-xs text-[#E8C4C5]">{b.totalUnits}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-white/12 bg-[#30232A] p-7 space-y-4">
            <h2 className="font-display text-2xl text-white border-b border-white/10 pb-3">
              {t('الوحدات الممثّلة في النموذج التفاعلي', 'Prototype Representative Residences')}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#C2AEB4]">
              {PROPERTIES.map((p) => (
                <li key={p.slug}>
                  <Link to={`/properties/${p.slug}`} className="hover:text-[#E8C4C5]">
                    {t(p.titleAr, p.titleEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-white/12 bg-[#30232A] p-7 space-y-4">
            <h2 className="font-display text-2xl text-white border-b border-white/10 pb-3">
              {t('أحدث مقالات مجلة ماشي', 'Featured Mashi Journal Articles')}
            </h2>
            <ul className="space-y-2.5 text-xs text-[#C2AEB4]">
              {BLOG_ARTICLES.map((a) => (
                <li key={a.slugEn}>
                  <Link to={`/blog/${a.slugEn}`} className="hover:text-[#E8C4C5]">
                    {t(a.titleAr, a.titleEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
};
