import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Layout } from '../components/Layout';
import { MashiLogo } from '../components/MashiLogo';
import { useLanguage } from '../context/LanguageContext';
import { HERO_SLIDES } from '../data/mashiData';

export const LoginPage: React.FC = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout darkHero hideFooter>
      <div className="min-h-screen pt-[74px] grid grid-cols-1 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-6 relative bg-[#21191E] text-white p-12 flex-col justify-between overflow-hidden border-e border-white/10">
          <img
            src={HERO_SLIDES[0].image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#21191E]/95 via-[#21191E]/65 to-[#21191E]/75" />
          <div className="relative z-10">
            <MashiLogo variant="light" showTagline />
          </div>
          <div className="relative z-10 max-w-md space-y-3">
            <p className="eyebrow text-[#E8C4C5]">{t('بوابة عملاء ماشي', 'MASHI RESIDENT PORTAL')}</p>
            <h2 className="font-display text-4xl leading-tight text-white">
              {t('مرحباً بعودتك إلى تجربة السكن المتكاملة', 'Welcome Back to Refined Riyadh Living')}
            </h2>
            <p className="text-sm text-[#C2AEB4]">
              {t(
                'تابع شققك المحفوظة، طلبات المعاينة، وتفاصيل عقودك بكل يسر ووضوح.',
                'Manage your saved residences, viewing requests, and leasing inquiries in one calm place.'
              )}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center bg-[#0B0B0F] px-6 py-14 sm:px-12">
          <div className="w-full max-w-md space-y-8">
            <div>
              <p className="eyebrow text-[#E8C4C5]">{t('تسجيل الدخول', 'SIGN IN')}</p>
              <h1 className="font-display text-4xl text-white mt-2">
                {t('مرحباً بعودتك', 'Welcome Back')}
              </h1>
            </div>

            {submitted ? (
              <div className="border border-white/12 bg-[#30232A] p-8 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#E8C4C5]" />
                <h2 className="font-display text-2xl text-white">
                  {t('محاكاة تسجيل الدخول ناجحة', 'Sign-In Prototype Preview')}
                </h2>
                <p className="text-xs text-[#C2AEB4]">
                  {t(
                    'هذا نموذج تصميمي واجهي فقط دون اتصال بقاعدة بيانات المصادقة.',
                    'This is a frontend design concept prototype without backend authentication.'
                  )}
                </p>
                <Link to="/properties-list" className="btn-gold text-xs w-full">
                  {t('الانتقال إلى العقارات', 'Explore Properties')}
                </Link>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5 bg-[#30232A] border border-white/12 p-7 sm:p-8"
              >
                <div>
                  <label htmlFor="login-email" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('البريد الإلكتروني *', 'Email Address *')}
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mashi-input"
                  />
                </div>
                <div>
                  <label htmlFor="login-pass" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('كلمة المرور *', 'Password *')}
                  </label>
                  <input
                    id="login-pass"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mashi-input"
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex items-center gap-2 text-[#C2AEB4] cursor-pointer">
                    <input type="checkbox" className="accent-[#E8C4C5]" />
                    <span>{t('تذكرني', 'Remember me')}</span>
                  </label>
                  <Link to="/contact" className="text-[#E8C4C5] hover:underline">
                    {t('نسيت كلمة المرور؟', 'Forgot password?')}
                  </Link>
                </div>

                <button type="submit" className="btn-gold w-full">
                  {t('تسجيل الدخول', 'Sign In')}
                </button>

                <p className="text-center text-xs text-[#C2AEB4] pt-2">
                  {t('ليس لديك حساب بعد؟', 'Don’t have an account yet?')}{' '}
                  <Link to="/register" className="font-semibold text-[#E8C4C5] hover:underline">
                    {t('إنشاء حساب جديد', 'Create Account')}
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const RegisterPage: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout darkHero hideFooter>
      <div className="min-h-screen pt-[74px] grid grid-cols-1 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-6 relative bg-[#21191E] text-white p-12 flex-col justify-between overflow-hidden border-e border-white/10">
          <img
            src={HERO_SLIDES[1].image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#21191E]/95 via-[#21191E]/65 to-[#21191E]/75" />
          <div className="relative z-10">
            <MashiLogo variant="light" showTagline />
          </div>
          <div className="relative z-10 max-w-md space-y-3">
            <p className="eyebrow text-[#E8C4C5]">{t('عضوية ماشي', 'JOIN MASHI')}</p>
            <h2 className="font-display text-4xl leading-tight text-white">
              {t('احفظ وحداتك المفضلة واحجز معايناتك بسهولة', 'Save Your Favorite Residences & Book Viewings')}
            </h2>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center bg-[#0B0B0F] px-6 py-14 sm:px-12">
          <div className="w-full max-w-md space-y-7">
            <div>
              <p className="eyebrow text-[#E8C4C5]">{t('حساب جديد', 'CREATE ACCOUNT')}</p>
              <h1 className="font-display text-4xl text-white mt-2">
                {t('إنشاء حساب جديد', 'Create Your Account')}
              </h1>
            </div>

            {submitted ? (
              <div className="border border-white/12 bg-[#30232A] p-8 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#E8C4C5]" />
                <h2 className="font-display text-2xl text-white">
                  {t('محاكاة إنشاء الحساب ناجحة', 'Registration Prototype Preview')}
                </h2>
                <Link to="/" className="btn-gold text-xs w-full">
                  {t('العودة للرئيسية', 'Return Home')}
                </Link>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4 bg-[#30232A] border border-white/12 p-7 sm:p-8"
              >
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('الاسم الكامل *', 'Full Name *')}
                  </label>
                  <input id="reg-name" name="name" type="text" required className="mashi-input" />
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('البريد الإلكتروني *', 'Email Address *')}
                  </label>
                  <input id="reg-email" name="email" type="email" autoComplete="email" required dir="ltr" className="mashi-input" />
                </div>
                <div>
                  <label htmlFor="reg-pass" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('كلمة المرور *', 'Password *')}
                  </label>
                  <input id="reg-pass" name="password" type="password" autoComplete="new-password" required dir="ltr" className="mashi-input" />
                </div>
                <div>
                  <label htmlFor="reg-confirm" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                    {t('تأكيد كلمة المرور *', 'Confirm Password *')}
                  </label>
                  <input id="reg-confirm" name="password_confirmation" type="password" autoComplete="new-password" required dir="ltr" className="mashi-input" />
                </div>

                <button type="submit" className="btn-gold w-full mt-2">
                  {t('إنشاء الحساب', 'Create Account')}
                </button>

                <p className="text-center text-xs text-[#C2AEB4] pt-2">
                  {t('لديك حساب بالفعل؟', 'Already have an account?')}{' '}
                  <Link to="/login" className="font-semibold text-[#E8C4C5] hover:underline">
                    {t('تسجيل الدخول', 'Sign In')}
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const DeleteAccountPage: React.FC = () => {
  const { t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout darkHero>
      <section className="obsidian-spotlight text-white pt-32 pb-14 border-b border-white/10">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          <p className="eyebrow text-[#E8C4C5]">{t('الخصوصية وإدارة الحساب', 'PRIVACY & ACCOUNT MANAGEMENT')}</p>
          <h1 className="font-display display-title text-4xl sm:text-5xl mt-2 text-white">
            {t('طلب حذف الحساب', 'Account Deletion Request')}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[760px] px-5 sm:px-8 py-14">
        <div className="border border-white/12 bg-[#30232A] p-7 sm:p-10 space-y-6">
          <div className="flex items-start gap-3 border border-[#F87171]/30 bg-[#261214]/75 p-4 text-xs text-[#FECACA]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#F87171]" />
            <p>
              {t(
                'تنبيه مهم: عند تأكيد طلب حذف الحساب، سيتم حذف حسابك وجميع البيانات المرتبطة به نهائياً خلال 24 ساعة ولا يمكن التراجع عن هذا الإجراء.',
                'Important Notice: Upon verification, your account and all associated data will be permanently deleted within 24 hours. This action cannot be undone.'
              )}
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#E8C4C5]" />
              <h2 className="font-display text-2xl text-white">
                {t('تم تسجيل طلب حذف الحساب (نموذج تصميمي)', 'Deletion Request Recorded (Prototype)')}
              </h2>
              <Link to="/" className="btn-outline-light text-xs">
                {t('العودة للرئيسية', 'Return Home')}
              </Link>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="del-phone" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                  {t('رقم الهاتف المرتبط بالحساب *', 'Phone Number Linked to Account *')}
                </label>
                <input
                  id="del-phone"
                  name="phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05XXXXXXXX"
                  className="mashi-input"
                />
              </div>
              <div>
                <label htmlFor="del-reason" className="block text-xs font-semibold text-[#F7EEEE] mb-1.5">
                  {t('سبب الحذف (اختياري)', 'Reason for Deletion (Optional)')}
                </label>
                <textarea
                  id="del-reason"
                  name="reason"
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="mashi-input resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-[2px] bg-[#991B1B] border border-[#F87171]/40 px-6 py-3 text-xs font-semibold text-white hover:bg-[#7F1D1D] cursor-pointer"
              >
                {t('إرسال طلب حذف الحساب', 'Submit Account Deletion Request')}
              </button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};
