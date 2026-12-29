import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, DISTRICTS } from '../data/mashiData';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Layout darkHero>
      <section className="obsidian-spotlight text-white pt-24 pb-10 border-b border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow text-[#E8C4C5]">{t('تواصل معنا · الرياض', 'CONTACT MASHI · RIYADH')}</p>
            <h1 className="font-display display-title text-3xl sm:text-4xl lg:text-[2.6rem] text-white">
              {t('نسعد بالتواصل معك في أي وقت', 'We Are Here to Assist You')}
            </h1>
            <p className="text-sm sm:text-base text-[#C2AEB4] leading-relaxed">
              {t(
                'سواء كنت تبحث عن شقة مفروشة للسكن الفوري أو ترغب بترتيب معاينة في أحد مجمعاتنا الـ 11 في الرياض، فريق ماشي جاهز لخدمتك.',
                'Whether you are seeking an immediate move-in furnished residence or scheduling a private viewing across our 11 Riyadh complexes, our team is ready to help.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/12 bg-[#30232A] divide-y divide-white/10">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-start gap-4 p-6 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E8C4C5]/15 border border-[#E8C4C5]/40 text-[#E8C4C5]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#E8C4C5]">{t('الهاتف المباشر', 'Direct Phone')}</p>
                  <p className="mt-1 font-display text-2xl text-white" dir="ltr">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#848492]">
                    {t('اتصال مباشر للاستفسارات وحجز المعاينات', 'Direct line for leasing inquiries & viewings')}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 p-6 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E8C4C5] text-[#21191E]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#E8C4C5]">{t('واتساب فوري', 'Instant WhatsApp')}</p>
                  <p className="mt-1 font-display text-2xl text-white">
                    {t('محادثة مباشرة مع مستشار ماشي', 'Message a Mashi Advisor')}
                  </p>
                  <p className="mt-1 text-xs text-[#848492]">
                    {t('استجابة سريعة لإرسال صور الوحدات والموقع', 'Rapid response for unit photos, pricing & map pins')}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-start gap-4 p-6 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/[0.05] border border-white/15 text-[#E8C4C5]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#E8C4C5]">{t('البريد الإلكتروني', 'Email')}</p>
                  <p className="mt-1 text-base font-semibold text-white">{CONTACT_INFO.email}</p>
                  <p className="mt-1 text-xs text-[#848492]">
                    {t('للاستفسارات الرسمية والشراكات والعقود', 'Official inquiries, corporate leases & partnerships')}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/[0.05] border border-white/15 text-[#E8C4C5]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#E8C4C5]">{t('العنوان', 'Location')}</p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {t(CONTACT_INFO.addressAr, CONTACT_INFO.addressEn)}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#848492]">
                    <Clock className="h-3.5 w-3.5 text-[#E8C4C5]" />
                    <span>{t('السبت – الخميس · 9:00 صباحاً – 9:00 مساءً', 'Sat – Thu · 9:00 AM – 9:00 PM')}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#E8C4C5]/30 bg-[#30232A] p-6 sm:p-8 rounded-[6px]">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#E8C4C5]/15 border border-[#E8C4C5]/40 text-[#E8C4C5]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="font-display text-3xl text-white">
                  {t('تم إرسال رسالتك بنجاح', 'Your Message Has Been Sent')}
                </h2>
                <p className="mx-auto max-w-md text-sm text-[#C2AEB4]">
                  {t(
                    'شكراً لتواصلك مع شركة ماشي للتسويق العقاري. سيقوم فريقنا بالرد عليك في أقرب وقت. (عرض تفاعلي ضمن النموذج التصميمي)',
                    'Thank you for reaching out to Mashi Real Estate Marketing. Our advisory desk will respond promptly. (Interactive prototype confirmation)'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setDistrict('');
                    setMessage('');
                  }}
                  className="btn-outline-light text-xs"
                >
                  {t('إرسال رسالة جديدة', 'Send Another Message')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <p className="eyebrow text-[#E8C4C5]">{t('أرسل لنا رسالة', 'DIRECT INQUIRY')}</p>
                  <h2 className="font-display text-3xl text-white mt-1">
                    {t('نموذج التواصل والاستفسار', 'Inquiry & Leasing Request')}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                      {t('الاسم الكامل *', 'Full Name *')}
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('أدخل اسمك', 'Enter your name')}
                      className="mashi-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                      {t('رقم الجوال / واتساب *', 'Mobile / WhatsApp *')}
                    </label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      dir="ltr"
                      className="mashi-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                      {t('البريد الإلكتروني *', 'Email Address *')}
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      dir="ltr"
                      className="mashi-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-district" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                      {t('الحي المطلوب (اختياري)', 'Preferred District (Optional)')}
                    </label>
                    <select
                      id="c-district"
                      name="district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="mashi-input"
                    >
                      <option value="">{t('اختر الحي', 'Select district')}</option>
                      {DISTRICTS.map((d) => (
                        <option key={d.id} value={String(d.id)}>
                          {t(d.nameAr, d.nameEn)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('الرسالة *', 'Message *')}
                  </label>
                  <textarea
                    id="c-msg"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(
                      'اكتب تفاصيل طلبك: نوع الشقة (استديو، غرفة وصالة، غرفتين)، الميزانية، وتاريخ الانتقال المتوقع...',
                      'Tell us about your requirements: apartment type (Studio, 1BR, 2BR), budget, and target move-in date...'
                    )}
                    className="mashi-input resize-none"
                  />
                </div>

                <button type="submit" className="btn-gold w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  <span>{t('إرسال الرسالة', 'Send Message')}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 border border-white/12 bg-[#30232A] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <span className="eyebrow text-[#E8C4C5]">{t('تغطيتنا الجغرافية', 'SERVICE FOOTPRINT')}</span>
            <span className="text-xs text-[#C2AEB4]">
              {t('الرياض · 7 أحياء رئيسية · 11 مجمعاً سكنياً', 'Riyadh · 7 Districts · 11 Complexes')}
            </span>
          </div>
          <iframe
            title={t('خريطة الرياض - ماشي للتسويق العقاري', 'Riyadh Map — Mashi Real Estate')}
            src="https://www.google.com/maps?q=Riyadh,Saudi+Arabia&output=embed"
            className="h-[360px] w-full border-0 invert-[90%] hue-rotate-180 contrast-[95%]"
            loading="lazy"
          />
        </div>
      </section>
    </Layout>
  );
};
