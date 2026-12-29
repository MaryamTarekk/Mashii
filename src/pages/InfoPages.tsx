import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Info, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useLanguage } from '../context/LanguageContext';
import { ABOUT_CONTENT, CONTACT_INFO, PLATFORM_STATS, WHY_CHOOSE_US } from '../data/mashiData';

const SAMPLE_FAQS = [
  {
    qAr: 'هل عقود الإيجار موثقة رسمياً عبر منصة إيجار؟',
    qEn: 'Are all rental contracts officially documented on the Ejar platform?',
    aAr: 'نعم، جميع عقود الإيجار الشهري والنصف سنوي والسنوي في مجمعات ماشي يتم توثيقها رسمياً عبر منصة إيجار لضمان حقوق المستأجر والشفافية الكاملة.',
    aEn: 'Yes. All monthly, semi-annual, and annual leases across Mashi complexes are officially documented through Saudi Arabia’s Ejar platform.',
  },
  {
    qAr: 'ما المدد الإيجارية المتاحة في شقق ماشي المفروشة؟',
    qEn: 'What lease durations are offered for Mashi furnished apartments?',
    aAr: 'نوفر خيارات مرنة تشمل الإيجار الشهري، والنصف سنوي، والسنوي حسب الوحدة والمجمع (كما هو موضح في بطاقة أسعار كل وحدة).',
    aEn: 'We offer flexible monthly, semi-annual, and annual leasing options depending on the selected residence and building.',
  },
  {
    qAr: 'هل يشمل الإيجار فواتير الكهرباء والمياه والإنترنت؟',
    qEn: 'Are electricity, water, and internet included in the rent?',
    aAr: 'العديد من وحدات ماشي — مثل العليا 1 والعارض 1 والنرجس 1 — تشمل الكهرباء والمياه والإنترنت ضمن الإيجار الشهري، ويتم توضيح ذلك صراحةً في تفاصيل كل شقة.',
    aEn: 'Many Mashi units—such as Al Olaya 1, Al Arid 1, and Al Narjis 1—include electricity, water, and internet in the monthly rent, clearly noted on each listing.',
  },
  {
    qAr: 'كيف يمكنني حجز معاينة لشقة قبل التعاقد؟',
    qEn: 'How can I schedule a viewing before signing?',
    aAr: 'يمكنك التواصل مباشرة مع مشرف العمارة عبر الرقم الظاهر في صفحة الشقة، أو حجز موعد فوري عبر زر «حجز معاينة» أو الواتساب على الرقم 00966555458305.',
    aEn: 'Call the building supervisor directly from any unit page, use the “Schedule a Viewing” modal, or message us on WhatsApp at 00966555458305.',
  },
];

export const InfoPage: React.FC = () => {
  const { slug } = useParams();
  const { isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (slug === 'story') {
    return (
      <Layout darkHero>
        <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <p className="eyebrow text-[#E8C4C5]">{t('عن شركة ماشي · قصتنا', 'ABOUT MASHI · OUR STORY')}</p>
            <h1 className="font-display display-title text-3xl sm:text-4xl lg:text-[2.6rem] mt-2 max-w-3xl text-white">
              {t('شركة ماشي للتسويق العقاري', 'Mashi Real Estate Marketing')}
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="eyebrow text-[#E8C4C5]">{t('من نحن', 'WHO WE ARE')}</p>
              <h2 className="font-display text-3xl sm:text-4xl text-white">
                {t('تشغيل وإدارة سكنية بمعيار ضيافة معاصر', 'Modern Furnished Living Operated with Hospitality Care')}
              </h2>
              <p className="text-base leading-[1.85] text-[#C2AEB4]">
                {t(ABOUT_CONTENT.bodyAr, ABOUT_CONTENT.bodyEn)}
              </p>
              <p className="text-base leading-[1.85] text-[#F7EEEE] border-s-2 border-[#E8C4C5] ps-5">
                {t(ABOUT_CONTENT.visionAr, ABOUT_CONTENT.visionEn)}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link to="/properties-list" className="btn-gold text-xs">
                  <span>{t('تصفح عقاراتنا', 'Explore Properties')}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link to="/p/team" className="btn-outline-light text-xs">
                  {t('فريقنا ورؤيتنا', 'Our Team & Vision')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#E8C4C5]/35 bg-[#30232A]">
                <img
                  src={ABOUT_CONTENT.image}
                  alt={t('شركة ماشي للتسويق العقاري', 'Mashi Architecture')}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-s border-white/10 bg-[#30232A]">
            {PLATFORM_STATS.map((s) => (
              <div key={s.value} className="border-e border-b border-white/10 p-7">
                <p className="font-display text-4xl font-bold text-[#E8C4C5]">{s.value}</p>
                <p className="mt-2 text-xs font-semibold text-white">{t(s.labelAr, s.labelEn)}</p>
              </div>
            ))}
          </div>
        </section>
      </Layout>
    );
  }

  if (slug === 'team') {
    return (
      <Layout darkHero>
        <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <p className="eyebrow text-[#E8C4C5]">{t('فريقنا ورؤيتنا', 'OUR TEAM & VISION')}</p>
            <h1 className="font-display display-title text-3xl sm:text-4xl lg:text-[2.6rem] mt-2 max-w-3xl text-white">
              {t('فريق تشغيل وإدارة عقارية متكامل في الرياض', 'Dedicated Property Operations Across Riyadh')}
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14 space-y-10">
          <div className="max-w-3xl border-s-2 border-[#E8C4C5] ps-6 space-y-3">
            <p className="eyebrow text-[#E8C4C5]">{t('رؤيتنا', 'OUR VISION')}</p>
            <p className="font-display text-2xl sm:text-3xl text-white leading-relaxed">
              {t(ABOUT_CONTENT.visionAr, ABOUT_CONTENT.visionEn)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-white/10 bg-[#30232A]">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.index} className="border-e border-b border-white/10 p-7 space-y-3">
                <span className="font-display text-3xl text-[#E8C4C5]">{item.index}</span>
                <h2 className="font-display text-2xl text-white">{t(item.titleAr, item.titleEn)}</h2>
                <p className="text-sm text-[#C2AEB4] leading-relaxed">{t(item.descAr, item.descEn)}</p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 border border-[#E8C4C5]/35 bg-[#E8C4C5]/8 p-5 text-xs text-[#F7EEEE]">
            <Info className="h-4 w-4 text-[#E8C4C5] shrink-0 mt-0.5" />
            <p>
              {t(
                'ملاحظة تصميمية: صفحة «فريقنا» الحالية في الموقع تحتوي على نص الرؤية فقط. عند الاعتماد، يمكن إضافة صور وسير أعضاء الإدارة ومشرفي المجمعات مباشرة داخل هذا التخطيط.',
                'Design note: The live /p/team page currently contains only the company vision statement. Upon approval, leadership and supervisor portraits can be populated directly into this layout without inventing fictional team members.'
              )}
            </p>
          </div>
        </section>
      </Layout>
    );
  }

  if (slug === 'faqs') {
    return (
      <Layout darkHero>
        <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <p className="eyebrow text-[#E8C4C5]">{t('الدعم والمعلومات', 'SUPPORT & INFORMATION')}</p>
            <h1 className="font-display display-title text-3xl sm:text-4xl mt-2 text-white">
              {t('الأسئلة الشائعة', 'Frequently Asked Questions')}
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 space-y-6">
          <div className="flex items-start gap-3 border border-[#E8C4C5]/35 bg-[#E8C4C5]/8 p-4 text-xs text-[#F7EEEE]">
            <Info className="h-4 w-4 text-[#E8C4C5] shrink-0 mt-0.5" />
            <p>
              {t(
                'الصفحة الحالية على الموقع الفعلي فارغة («المحتوى غير متوفر حالياً»). الأسئلة أدناه نموذج تصميمي مستخلص من سياسات ماشي الفعلية (منصة إيجار والمرافق) بانتظار اعتماد الصياغة النهائية من الشركة.',
                'The live /p/faqs page is currently empty. The interactive accordion below demonstrates the proposed layout using verified Mashi operational details, pending final client copy approval.'
              )}
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10 bg-[#30232A]">
            {SAMPLE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.qEn}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start cursor-pointer hover:bg-white/[0.03]"
                  >
                    <span className="font-display text-xl sm:text-2xl text-white">
                      {t(item.qAr, item.qEn)}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#E8C4C5] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm leading-relaxed text-[#C2AEB4]">
                      {t(item.aAr, item.aEn)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </Layout>
    );
  }

  const metaMap: Record<
    string,
    { eyebrowAr: string; eyebrowEn: string; titleAr: string; titleEn: string; descAr: string; descEn: string }
  > = {
    terms: {
      eyebrowAr: 'الوثائق القانونية',
      eyebrowEn: 'LEGAL & COMPLIANCE',
      titleAr: 'شروط الخدمة وسياسة الخصوصية',
      titleEn: 'Terms of Service & Privacy Policy',
      descAr:
        'تخطيط مقترح لصفحة الشروط والأحكام وسياسة الخصوصية (الصفحة الحالية في الموقع الفعلي تظهر «المحتوى غير متوفر حالياً» — بانتظار تزويد النص القانوني المعتمد من شركة ماشي).',
      descEn:
        'Proposed editorial reading template for Mashi’s Terms of Service and Privacy Policy. (The live /p/terms page is currently empty; awaiting final legal copy from Mashi.)',
    },
    jobs: {
      eyebrowAr: 'انضم إلى فريقنا',
      eyebrowEn: 'CAREERS AT MASHI',
      titleAr: 'الوظائف والفرص المهنية',
      titleEn: 'Careers & Opportunities',
      descAr:
        'تخطيط مقترح لصفحة الوظائف (الصفحة الحالية في الموقع الفعلي فارغة — بانتظار إدراج الشواغر الفعلية من إدارة الموارد البشرية في ماشي).',
      descEn:
        'Proposed template for Mashi Careers. (The live /p/jobs page is currently empty; awaiting live job openings from Mashi HR.)',
    },
    resources: {
      eyebrowAr: 'مكتبة المستأجر',
      eyebrowEn: 'RESIDENT RESOURCES',
      titleAr: 'الموارد والأدلة العقارية',
      titleEn: 'Real Estate Resources & Guides',
      descAr:
        'تخطيط مقترح لصفحة الموارد (الصفحة الحالية في الموقع الفعلي فارغة). يمكنك استكشاف أكثر من 251 مقالاً عملياً عبر مجلة ماشي العقارية.',
      descEn:
        'Proposed template for Resident Resources. (The live /p/resources page is currently empty.) Meanwhile, explore 251 practical guides in Mashi Journal.',
    },
    help: {
      eyebrowAr: 'خدمة السكان',
      eyebrowEn: 'RESIDENT SUPPORT',
      titleAr: 'مركز المساعدة',
      titleEn: 'Help Center',
      descAr:
        'تخطيط مقترح لمركز المساعدة (الصفحة الحالية في الموقع الفعلي فارغة). للتواصل الفوري مع فريق ماشي، استخدم قنوات الاتصال المباشرة أدناه.',
      descEn:
        'Proposed Help Center layout. (The live /p/help page is currently empty.) For immediate assistance, use Mashi’s verified contact channels below.',
    },
  };

  const info = metaMap[slug ?? 'terms'] ?? metaMap.terms;

  return (
    <Layout darkHero>
      <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <p className="eyebrow text-[#E8C4C5]">{t(info.eyebrowAr, info.eyebrowEn)}</p>
          <h1 className="font-display display-title text-3xl sm:text-4xl mt-2 text-white">
            {t(info.titleAr, info.titleEn)}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-5 sm:px-8 py-10">
        <div className="border border-white/12 bg-[#30232A] p-6 sm:p-9 space-y-5 rounded-[6px]">
          <div className="inline-flex items-center gap-2 bg-[#E8C4C5]/12 border border-[#E8C4C5]/35 px-3 py-1.5 text-xs font-semibold text-[#E8C4C5]">
            <Info className="h-4 w-4" />
            <span>
              {t('تخطيط تصميمي جاهز — بانتظار المحتوى المعتمد من الشركة', 'Concept Layout Ready — Pending Final Client Copy')}
            </span>
          </div>

          <p className="text-base leading-relaxed text-[#C2AEB4]">
            {t(info.descAr, info.descEn)}
          </p>

          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-gold text-xs">
              <span>{t('التواصل مع فريق ماشي', 'Contact Mashi Team')}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <a href={CONTACT_INFO.phoneHref} className="btn-outline-light text-xs">
              <Phone className="h-4 w-4" />
              <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <Link to="/blog" className="btn-outline-light text-xs">
              {t('تصفح مجلة ماشي', 'Explore Mashi Journal')}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
