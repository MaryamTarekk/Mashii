import React, { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ViewingModalProps {
  open: boolean;
  onClose: () => void;
  propertyTitle?: string;
  leaseTypeDefault?: string;
}

export const ViewingModal: React.FC<ViewingModalProps> = ({
  open,
  onClose,
  propertyTitle,
  leaseTypeDefault = 'monthly',
}) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [leaseTerm, setLeaseTerm] = useState(leaseTypeDefault);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setDate('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#21191E]/72 backdrop-blur-xs"
        onClick={resetAndClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-[6px] bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] shadow-[var(--shadow-card)] overflow-hidden animate-page-enter">
        <div className="editorial-plum-band flex items-start justify-between px-6 py-5 border-b border-[var(--border)]">
          <div>
            <p className="eyebrow text-[#E8C4C5]">{t('حجز معاينة خاصة', 'Private Viewing')}</p>
            <h3 className="font-display text-2xl font-semibold text-[#F7EEEE] mt-1">
              {t('ترتيب زيارة للوحدة السكنية', 'Schedule a Residence Visit')}
            </h3>
            {propertyTitle && (
              <p className="mt-1 text-xs text-[#C2AEB4] line-clamp-1">{propertyTitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={t('إغلاق', 'Close')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#F7EEEE]/25 text-[#F7EEEE] hover:border-[#E8C4C5] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[4px] bg-[var(--primary-soft)] border border-[var(--primary)]/35 text-[var(--primary)]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-[var(--accent)]">
                {t('تم استلام طلب المعاينة بنجاح', 'Viewing Request Received')}
              </h4>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                {t(
                  'شكراً لك. سيتواصل معك مشرف المجمع لتأكيد موعد المعاينة قريباً. (عرض تفاعلي ضمن النموذج التصميمي)',
                  'Thank you. Our building supervisor will contact you shortly to confirm your appointment. (Interactive prototype confirmation)'
                )}
              </p>
              <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://wa.me/966555458305"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary text-xs"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t('تأكيد سريع عبر واتساب', 'Fast Confirm on WhatsApp')}</span>
                </a>
                <button type="button" onClick={resetAndClose} className="btn-outline-dark text-xs">
                  {t('إغلاق', 'Close')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="vm-name" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                  {t('الاسم الكامل *', 'Full Name *')}
                </label>
                <input
                  id="vm-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('أدخل اسمك الكامل', 'Enter your full name')}
                  className="mashi-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vm-phone" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                    {t('رقم الجوال / واتساب *', 'Mobile / WhatsApp *')}
                  </label>
                  <input
                    id="vm-phone"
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
                <div>
                  <label htmlFor="vm-date" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                    {t('التاريخ المفضل', 'Preferred Date')}
                  </label>
                  <input
                    id="vm-date"
                    name="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mashi-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="vm-term" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                  {t('مدة الإيجار المطلوبة', 'Preferred Lease Term')}
                </label>
                <select
                  id="vm-term"
                  name="lease_term"
                  value={leaseTerm}
                  onChange={(e) => setLeaseTerm(e.target.value)}
                  className="mashi-input"
                >
                  <option value="monthly">{t('إيجار شهري', 'Monthly Lease')}</option>
                  <option value="semi-annual">{t('إيجار نصف سنوي', 'Semi-Annual Lease')}</option>
                  <option value="annual">{t('إيجار سنوي', 'Annual Lease')}</option>
                </select>
              </div>

              <div>
                <label htmlFor="vm-notes" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                  {t('ملاحظات إضافية (اختياري)', 'Additional Notes (Optional)')}
                </label>
                <textarea
                  id="vm-notes"
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t('الوقت المناسب للمعاينة أو أي استفسار...', 'Preferred visit time or any inquiry...')}
                  className="mashi-input resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button type="submit" className="btn-primary flex-1">
                  <Calendar className="h-4 w-4" />
                  <span>{t('تأكيد طلب المعاينة', 'Confirm Viewing Request')}</span>
                </button>
                <a href="tel:+966555458305" className="btn-outline-dark">
                  <Phone className="h-4 w-4" />
                  <span>{t('اتصال مباشر', 'Call')}</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
