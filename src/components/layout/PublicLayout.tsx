import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  LANDING_FOOTER,
  LANDING_NAV_COPY,
  pickText,
} from '../../data/landingData';
import { Modal } from '../ui/Overlays';
import { renderBrandText } from '../ui/Primitives';

type LegalPolicyKey = 'privacy' | 'terms' | 'refund' | null;

const LEGAL_COPY: Record<
  Exclude<LegalPolicyKey, null>,
  {
    title: { bn: string; en: string };
    updated: { bn: string; en: string };
    sections: { heading: { bn: string; en: string }; body: { bn: string; en: string } }[];
  }
> = {
  privacy: {
    title: { bn: 'গোপনীয়তা নীতি', en: 'Privacy Policy' },
    updated: { bn: 'Firebase Auth ও Firestore সংরক্ষণ', en: 'Firebase Auth & Firestore Storage' },
    sections: [
      {
        heading: { bn: '১. অ্যাকাউন্ট ও কোর্স তথ্য', en: '1. Account & Enrollment Data' },
        body: {
          bn: 'শিক্ষার্থীর নাম, ইমেইল, ফোন নম্বর, কোর্স এনরোলমেন্ট এবং ভর্তির অনুরোধ Firebase Authentication ও Firestore ডাটাবেজে নিরাপদভাবে সংরক্ষিত হয়। কেবল থিম ও ভাষার পছন্দ ব্রাউজারে সংরক্ষণ করা হয়।',
          en: 'Student account profiles, course enrollments, and enrollment requests are stored in Firebase Authentication and Firestore. Only theme and language preferences are kept in browser storage.',
        },
      },
      {
        heading: { bn: '২. একাডেমিক তথ্য ব্যবহার', en: '2. Academic Data Usage' },
        body: {
          bn: 'কোর্স আনলক, ক্লাস প্রগ্রেস এবং পোর্টাল সুবিধা প্রদানের জন্য শুধুমাত্র অনুমোদিত তথ্য ব্যবহৃত হয়।',
          en: 'Enrollment records and profile fields are used strictly to manage course access and portal experience.',
        },
      },
    ],
  },
  terms: {
    title: { bn: 'শর্তাবলি (প্রিভিউ)', en: 'Terms & Conditions (Preview Draft)' },
    updated: { bn: 'প্রিভিউ সংস্করণ', en: 'Preview Draft' },
    sections: [
      {
        heading: { bn: '১. শিক্ষাগত ব্যবহার', en: '1. Educational Use' },
        body: {
          bn: 'Aspire Scholar-এর সকল লেসন, পিডিএফ নোট এবং মডেল টেস্ট ব্যক্তিগত পরীক্ষার প্রস্তুতির জন্য নির্ধারিত।',
          en: 'All Aspire Scholar lessons, PDF notes, and model tests are intended for personal academic preparation.',
        },
      },
      {
        heading: { bn: '২. পরীক্ষার নিয়মাবলি', en: '2. Examination Integrity' },
        body: {
          bn: 'টাইমড মডেল টেস্টে নির্ধারিত সময়সীমা ও -০.২৫ নেগেটিভ মার্কিং প্রযোজ্য থাকে।',
          en: 'Timed model tests enforce standard duration limits and -0.25 negative marking.',
        },
      },
    ],
  },
  refund: {
    title: { bn: 'রিফান্ড নীতি (প্রিভিউ)', en: 'Refund Policy (Preview Draft)' },
    updated: { bn: 'পেমেন্ট গেটওয়ে সংযুক্তির পূর্বে প্রিভিউ', en: 'Pending Payment Gateway Integration' },
    sections: [
      {
        heading: { bn: '১. অনলাইন পেমেন্ট সংযুক্ত নয়', en: '1. Manual Admission & Enrollment' },
        body: {
          bn: 'বর্তমানে ওয়েবসাইটে অনলাইন পেমেন্ট গেটওয়ে সংযুক্ত করা হয়নি। ভর্তি নিশ্চিত হলে অ্যাডমিন আপনার অ্যাকাউন্টে কোর্স সক্রিয় করে দেবেন।',
          en: 'Online payment checkout is not enabled yet. Contact the admission desk to activate course enrollment for your account.',
        },
      },
    ],
  },
};

function LanguageSegmentedToggle({
  language,
  onSelect,
}: {
  language: 'bn' | 'en';
  onSelect: (next: 'bn' | 'en') => void;
}) {
  return (
    <div
      role="group"
      aria-label={language === 'bn' ? 'ভাষা নির্বাচন করুন' : 'Select language'}
      className="relative inline-grid grid-cols-2 items-center rounded-full border border-slate-200 bg-slate-200/85 dark:border-white/12 dark:bg-[#131F35] p-0.5 shrink-0"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-[#F5B52E] shadow-xs transition-transform duration-200 ease-out ${
          language === 'en' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      <button
        type="button"
        onClick={() => onSelect('bn')}
        aria-pressed={language === 'bn'}
        aria-label="Bangla"
        className={`relative z-10 inline-flex items-center justify-center rounded-full px-2.5 sm:px-3 py-1 min-h-[30px] text-[11px] sm:text-xs leading-none cursor-pointer transition-colors duration-200 whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B52E]/70 ${
          language === 'bn'
            ? 'font-bold text-white'
            : 'font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
        }`}
      >
        BN
      </button>
      <button
        type="button"
        onClick={() => onSelect('en')}
        aria-pressed={language === 'en'}
        aria-label="English"
        className={`relative z-10 inline-flex items-center justify-center rounded-full px-2.5 sm:px-3 py-1 min-h-[30px] text-[11px] sm:text-xs leading-none cursor-pointer transition-colors duration-200 whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B52E]/70 ${
          language === 'en'
            ? 'font-bold text-white'
            : 'font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme, language, changeLanguage, user, authReady, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<LegalPolicyKey>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const dashboardPath = user?.role === 'teacher' || user?.role === 'admin' ? '/teacher' : '/dashboard';

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      active
        ? 'text-[#176B9A] dark:text-[#20B8C5] font-semibold'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-slate-900 dark:bg-[#0B1324] dark:text-slate-100 transition-colors overflow-x-hidden">
      {/* Section 1: Sticky Navbar */}
      <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#0B1324]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="text-base sm:text-xl font-bold tracking-tight text-[#F5B52E] whitespace-nowrap shrink-0 font-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20B8C5] rounded"
          >
            Aspire Scholar
          </Link>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
              {pickText(LANDING_NAV_COPY.home, language)}
            </NavLink>
            <NavLink to="/courses" className={({ isActive }) => navLinkClass(isActive)}>
              {pickText(LANDING_NAV_COPY.courses, language)}
            </NavLink>
            <NavLink to="/results" className={({ isActive }) => navLinkClass(isActive)}>
              {pickText(LANDING_NAV_COPY.results, language)}
            </NavLink>
            <NavLink to="/teachers" className={({ isActive }) => navLinkClass(isActive)}>
              {pickText(LANDING_NAV_COPY.teachers, language)}
            </NavLink>
          </nav>

          {/* Zone 3: Language Toggle, Auth Actions (Login/Sign up or Name/Logout) & Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
            <LanguageSegmentedToggle language={language} onSelect={changeLanguage} />

            {authReady && user ? (
              <>
                <Link
                  to={dashboardPath}
                  title={user.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#131F35] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-800 dark:text-white hover:border-[#20B8C5]/60 transition-colors min-h-[36px] max-w-[84px] sm:max-w-[160px]"
                >
                  <UserIcon className="hidden sm:inline w-3.5 h-3.5 text-[#20B8C5] shrink-0" />
                  <span className="truncate">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-2 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
                >
                  <LogOut className="hidden sm:inline w-3.5 h-3.5 shrink-0" />
                  <span>{pickText(LANDING_NAV_COPY.logout, language)}</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                >
                  {pickText(LANDING_NAV_COPY.login, language)}
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/60"
                >
                  {pickText(LANDING_NAV_COPY.signUp, language)}
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen
                  ? pickText(LANDING_NAV_COPY.closeMenuLabel, language)
                  : pickText(LANDING_NAV_COPY.menuLabel, language)
              }
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#131F35] text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#111C33] px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto shadow-xl">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1 text-sm font-medium">
              <Link
                to="/"
                className="py-2.5 px-3 rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                {pickText(LANDING_NAV_COPY.home, language)}
              </Link>
              <Link
                to="/courses"
                className="py-2.5 px-3 rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                {pickText(LANDING_NAV_COPY.courses, language)}
              </Link>
              <Link
                to="/results"
                className="py-2.5 px-3 rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                {pickText(LANDING_NAV_COPY.results, language)}
              </Link>
              <Link
                to="/teachers"
                className="py-2.5 px-3 rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                {pickText(LANDING_NAV_COPY.teachers, language)}
              </Link>
              <div className="my-1 border-t border-slate-200 dark:border-white/10" />
              <Link
                to="/resources"
                className="py-2 px-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 text-xs"
              >
                {pickText(LANDING_NAV_COPY.resources, language)}
              </Link>
              <Link
                to="/about"
                className="py-2 px-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 text-xs"
              >
                {pickText(LANDING_NAV_COPY.about, language)}
              </Link>
              <Link
                to="/contact"
                className="py-2 px-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 text-xs"
              >
                {pickText(LANDING_NAV_COPY.contact, language)}
              </Link>
              <Link
                to="/faq"
                className="py-2 px-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 text-xs"
              >
                {pickText(LANDING_NAV_COPY.faq, language)}
              </Link>
              {user && (
                <Link
                  to={dashboardPath}
                  className="py-2.5 px-3 rounded-lg text-[#176B9A] dark:text-[#20B8C5] font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
                >
                  {pickText(LANDING_NAV_COPY.dashboard, language)} ({user.name})
                </Link>
              )}
            </nav>

            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>
                  {theme === 'dark'
                    ? pickText(LANDING_NAV_COPY.themeLight, language)
                    : pickText(LANDING_NAV_COPY.themeDark, language)}
                </span>
              </button>

              {user ? (
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F97316] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{pickText(LANDING_NAV_COPY.logout, language)}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    {pickText(LANDING_NAV_COPY.login, language)}
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center rounded-lg bg-[#F97316] text-white px-4 py-2 text-xs font-semibold"
                  >
                    {pickText(LANDING_NAV_COPY.signUp, language)}
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 min-w-0">{children}</main>

      {/* Section 9: Footer (Phone, WhatsApp, Address, Social Links) */}
      <footer id="contact-footer" className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#070D19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Brand + Toggles */}
            <div className="space-y-3">
              <p className="text-xl font-bold tracking-tight text-[#F5B52E] font-display">
                Aspire Scholar
              </p>
              <p className="text-sm font-medium text-[#176B9A] dark:text-[#20B8C5]">
                {pickText(LANDING_FOOTER.tagline, language)}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {pickText(LANDING_FOOTER.description, language)}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <LanguageSegmentedToggle language={language} onSelect={changeLanguage} />
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>
                    {theme === 'dark'
                      ? pickText(LANDING_NAV_COPY.themeLight, language)
                      : pickText(LANDING_NAV_COPY.themeDark, language)}
                  </span>
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-3.5">
                {pickText(LANDING_FOOTER.quickLinksTitle, language)}
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/" className="hover:text-[#176B9A] dark:hover:text-[#20B8C5] transition-colors">
                    {pickText(LANDING_NAV_COPY.home, language)}
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="hover:text-[#176B9A] dark:hover:text-[#20B8C5] transition-colors">
                    {pickText(LANDING_NAV_COPY.courses, language)}
                  </Link>
                </li>
                <li>
                  <Link to="/results" className="hover:text-[#176B9A] dark:hover:text-[#20B8C5] transition-colors">
                    {pickText(LANDING_NAV_COPY.results, language)}
                  </Link>
                </li>
                <li>
                  <Link to="/teachers" className="hover:text-[#176B9A] dark:hover:text-[#20B8C5] transition-colors">
                    {pickText(LANDING_NAV_COPY.teachers, language)}
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-[#176B9A] dark:hover:text-[#20B8C5] transition-colors">
                    {pickText(LANDING_NAV_COPY.resources, language)}
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-[#176B9A] dark:hover:text-[#20B8C5] transition-colors">
                    {pickText(LANDING_NAV_COPY.portal, language)}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact: Phone, WhatsApp, Address */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-3.5">
                {pickText(LANDING_FOOTER.contactTitle, language)}
              </p>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-slate-500">
                      {pickText(LANDING_FOOTER.phoneLabel, language)}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 break-words">
                      {LANDING_FOOTER.phoneValue}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#20B8C5] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-slate-500">
                      {pickText(LANDING_FOOTER.whatsappLabel, language)}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 break-words">
                      {LANDING_FOOTER.whatsappValue}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#20B8C5] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-slate-500">
                      {pickText(LANDING_FOOTER.emailLabel, language)}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 break-all">
                      {LANDING_FOOTER.emailValue}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#20B8C5] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-slate-500">
                      {pickText(LANDING_FOOTER.addressLabel, language)}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {pickText(LANDING_FOOTER.addressValue, language)}
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-3.5">
                {pickText(LANDING_FOOTER.socialTitle, language)}
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {LANDING_FOOTER.socialLinks.map((soc) => {
                  const isExternal = /^https?:\/\//i.test(soc.href);
                  const cls =
                    'inline-flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131F35] px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#20B8C5]/60 transition-colors min-w-0';
                  const inner = (
                    <>
                      <span className="truncate">{soc.label}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                        <span>{soc.placeholder}</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </>
                  );

                  return isExternal ? (
                    <a
                      key={soc.id}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link key={soc.id} to={soc.href} className={cls}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Link to="/contact" className="text-[#176B9A] dark:text-[#20B8C5] hover:underline">
                  {pickText(LANDING_NAV_COPY.contact, language)}
                </Link>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <Link to="/faq" className="text-[#176B9A] dark:text-[#20B8C5] hover:underline">
                  {pickText(LANDING_NAV_COPY.faq, language)}
                </Link>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <Link to="/about" className="text-[#176B9A] dark:text-[#20B8C5] hover:underline">
                  {pickText(LANDING_NAV_COPY.about, language)}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>{renderBrandText(pickText(LANDING_FOOTER.legal.copyright, language))}</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                {pickText(LANDING_FOOTER.legal.privacy, language)}
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                {pickText(LANDING_FOOTER.legal.terms, language)}
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('refund')}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                {pickText(LANDING_FOOTER.legal.refund, language)}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal & Policy Modal */}
      <Modal
        open={activePolicy !== null}
        onClose={() => setActivePolicy(null)}
        title={activePolicy ? pickText(LEGAL_COPY[activePolicy].title, language) : ''}
        description={activePolicy ? pickText(LEGAL_COPY[activePolicy].updated, language) : ''}
        maxWidth="max-w-xl"
      >
        {activePolicy && (
          <div className="space-y-4">
            {LEGAL_COPY[activePolicy].sections.map((sec) => (
              <div
                key={sec.heading.en}
                className="rounded-xl border border-slate-200 dark:border-white/10 p-4"
              >
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {pickText(sec.heading, language)}
                </h4>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {renderBrandText(pickText(sec.body, language))}
                </p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
