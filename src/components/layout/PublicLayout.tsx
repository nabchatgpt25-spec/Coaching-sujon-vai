import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  Languages,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COURSES, FREE_RESOURCES, INSTRUCTORS } from '../../data/demoData';
import { Dropdown, Modal } from '../ui/Overlays';

type LegalPolicyKey = 'privacy' | 'terms' | 'refund' | null;

const LEGAL_COPY: Record<
  Exclude<LegalPolicyKey, null>,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy (Platform Preview Draft)',
    updated: 'Draft Preview · Phase 1 Public Architecture',
    sections: [
      {
        heading: '1. Demo Environment Notice',
        body: 'In this Phase 1 frontend preview, any profile or study preferences entered are stored locally in your browser via localStorage. No real personal data is transmitted to external servers.',
      },
      {
        heading: '2. Planned Account & Academic Data Handling',
        body: 'When authentication and database services are connected in production, student identity, enrolled courses, exam submissions, and analytics will be stored with strict role-based access controls.',
      },
      {
        heading: '3. Privacy Controls',
        body: 'Students will be able to hide their public rank on batch leaderboards and request profile updates or account support once official support channels are configured.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions (Platform Preview Draft)',
    updated: 'Draft Preview · Phase 1 Public Architecture',
    sections: [
      {
        heading: '1. Educational Use & Content Access',
        body: 'EDUVERSE course previews, model tests, and study materials are structured for personal academic preparation. Redistribution or commercial mirroring of lessons and test banks is prohibited.',
      },
      {
        heading: '2. Demo Showcase Disclaimer',
        body: 'Metrics, sample student feedback, sample faculty cards, and showcase results displayed in Phase 1 are clearly labeled demo placeholders illustrating the platform structure.',
      },
      {
        heading: '3. Examination Integrity',
        body: 'Official timed exams apply standardized negative marking and submission deadlines. Automated attempts or sharing active exam keys violates academic conduct guidelines.',
      },
    ],
  },
  refund: {
    title: 'Refund Policy (Platform Preview Draft)',
    updated: 'Draft Preview · Pending Payment Gateway Integration',
    sections: [
      {
        heading: '1. No Live Payments in Current Preview',
        body: 'Real payment processing (SSLCommerz, bKash, Nagad) is not yet active. Unlocking courses in this preview uses local demo state with zero financial charge.',
      },
      {
        heading: '2. Planned Verified Refund Guidelines',
        body: 'Upon launch of paid batches, transparent eligibility windows for duplicate transactions or verified technical access issues will be published prior to checkout.',
      },
    ],
  },
};

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme, language, toggleLanguage, copy } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePolicy, setActivePolicy] = useState<LegalPolicyKey>(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Keyboard shortcut Cmd/Ctrl + K for public search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matchedCourses = COURSES.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.track.toLowerCase().includes(q) ||
        c.subjectTags.some((tag) => tag.toLowerCase().includes(q))
    ).slice(0, 4);

    const matchedTeachers = INSTRUCTORS.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.subjectEn.toLowerCase().includes(q) ||
        t.subjectBn.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedResources = FREE_RESOURCES.filter(
      (r) =>
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    ).slice(0, 3);

    return { matchedCourses, matchedTeachers, matchedResources };
  }, [searchQuery]);

  const isTrackActive = (track: string) =>
    location.pathname === '/courses' && new URLSearchParams(location.search).get('track') === track;

  const navLinkClass = (active: boolean) =>
    `transition-colors whitespace-nowrap shrink-0 text-[13px] font-medium ${
      active
        ? 'text-[#176B9A] dark:text-[#20B8C5] font-semibold'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-slate-900 dark:bg-[#101827] dark:text-slate-100 transition-colors">
      {/* Public Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#101827]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 font-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20B8C5] rounded"
          >
            EDUVERSE
          </Link>

          {/* Desktop Navigation: Full inline links on xl+, grouped Admissions dropdown on lg */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-5 min-w-0">
            <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
              {copy.navHome}
            </NavLink>
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                navLinkClass(isActive && !new URLSearchParams(location.search).get('track'))
              }
            >
              {copy.navCourses}
            </NavLink>

            {/* Full Track Links on xl+ */}
            <div className="hidden xl:flex items-center gap-5">
              <Link to="/courses?track=medical" className={navLinkClass(isTrackActive('medical'))}>
                {copy.navMedical}
              </Link>
              <Link to="/courses?track=engineering" className={navLinkClass(isTrackActive('engineering'))}>
                {copy.navEngineering}
              </Link>
              <Link to="/courses?track=university" className={navLinkClass(isTrackActive('university'))}>
                {copy.navUniversity}
              </Link>
            </div>

            {/* Compact Admissions Dropdown on lg (1024–1279px) so nothing ever wraps or overflows */}
            <div className="xl:hidden">
              <Dropdown
                align="left"
                trigger={
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                      isTrackActive('medical') || isTrackActive('engineering') || isTrackActive('university')
                    )}`}
                  >
                    <span>Admissions</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                }
              >
                {(close) => (
                  <div className="p-1.5 space-y-0.5 text-sm">
                    <Link
                      to="/courses?track=medical"
                      onClick={close}
                      className="block rounded-lg px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      {copy.navMedical}
                    </Link>
                    <Link
                      to="/courses?track=engineering"
                      onClick={close}
                      className="block rounded-lg px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      {copy.navEngineering}
                    </Link>
                    <Link
                      to="/courses?track=university"
                      onClick={close}
                      className="block rounded-lg px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      {copy.navUniversity}
                    </Link>
                    <Link
                      to="/courses?track=hsc"
                      onClick={close}
                      className="block rounded-lg px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      HSC Academic
                    </Link>
                  </div>
                )}
              </Dropdown>
            </div>

            <NavLink to="/teachers" className={({ isActive }) => navLinkClass(isActive)}>
              {copy.navTeachers}
            </NavLink>
            <NavLink to="/results" className={({ isActive }) => navLinkClass(isActive)}>
              {copy.navResults}
            </NavLink>
            <NavLink to="/resources" className={({ isActive }) => navLinkClass(isActive)}>
              {copy.navResources}
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
              {copy.navAbout}
            </NavLink>
          </nav>

          {/* Right Side Actions: Search icon, Login, Get Started / Enroll Now */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses, teachers, and resources"
              title="Search (⌘K)"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/login"
              className="hidden sm:inline-flex items-center justify-center rounded-lg px-3 py-2 text-[13px] font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navLogin}
            </Link>

            <Link
              to="/register"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20B8C5]"
            >
              {copy.navEnroll}
            </Link>

            <Link
              to="/register"
              className="sm:hidden inline-flex items-center justify-center rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Enroll
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm font-medium">
              <Link to="/" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navHome}
              </Link>
              <Link to="/courses" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navCourses}
              </Link>
              <Link to="/courses?track=medical" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navMedical}
              </Link>
              <Link to="/courses?track=engineering" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navEngineering}
              </Link>
              <Link to="/courses?track=university" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navUniversity}
              </Link>
              <Link to="/teachers" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navTeachers}
              </Link>
              <Link to="/results" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navResults}
              </Link>
              <Link to="/resources" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navResources}
              </Link>
              <Link to="/about" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.navAbout}
              </Link>
              <Link to="/contact" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                Contact Us
              </Link>
              <Link to="/faq" className="py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5">
                FAQ
              </Link>
              <Link to="/dashboard" className="py-2.5 px-3 rounded-lg text-[#176B9A] dark:text-[#20B8C5] font-semibold hover:bg-slate-100 dark:hover:bg-white/5">
                {copy.ctaPortal}
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{theme === 'dark' ? 'Light' : 'Dark Navy'}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? 'বাংলা' : 'EN'}</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  {copy.navLogin}
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-lg bg-[#176B9A] text-white px-4 py-2 text-xs font-semibold"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Public Footer */}
      <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1523]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-3">
              <p className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-display">
                EDUVERSE
              </p>
              <p className="text-sm font-medium text-[#176B9A] dark:text-[#20B8C5]">
                Your Future. Your Campus.
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Structured Medical, Engineering, University, and HSC preparation built for students across Bangladesh.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Navy'}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? 'বাংলা লেবেল' : 'English'}</span>
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white mb-3">Quick Links</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white">Home</Link></li>
                <li><Link to="/courses" className="hover:text-slate-900 dark:hover:text-white">Course Marketplace</Link></li>
                <li><Link to="/teachers" className="hover:text-slate-900 dark:hover:text-white">Faculty Showcase</Link></li>
                <li><Link to="/results" className="hover:text-slate-900 dark:hover:text-white">Results Showcase</Link></li>
                <li><Link to="/resources" className="hover:text-slate-900 dark:hover:text-white">Free Resources</Link></li>
                <li><Link to="/about" className="hover:text-slate-900 dark:hover:text-white">About EDUVERSE</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white mb-3">Academic Tracks</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/courses?track=medical" className="hover:text-slate-900 dark:hover:text-white">Medical Admission</Link></li>
                <li><Link to="/courses?track=engineering" className="hover:text-slate-900 dark:hover:text-white">Engineering Admission</Link></li>
                <li><Link to="/courses?track=university" className="hover:text-slate-900 dark:hover:text-white">University Admission (DU / GST)</Link></li>
                <li><Link to="/courses?track=hsc" className="hover:text-slate-900 dark:hover:text-white">HSC Academic Programs</Link></li>
                <li><Link to="/dashboard" className="hover:text-slate-900 dark:hover:text-white">Demo Student Portal</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white mb-3">Contact & Support</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/contact" className="hover:text-slate-900 dark:hover:text-white">Contact Form & Inquiry</Link></li>
                <li><Link to="/faq" className="hover:text-slate-900 dark:hover:text-white">Frequently Asked Questions</Link></li>
                <li className="text-xs text-slate-500 dark:text-slate-400">
                  Email: [Official Support Email Placeholder]
                </li>
                <li className="text-xs text-slate-500 dark:text-slate-400">
                  Phone: [Student Helpline Placeholder]
                </li>
                <li className="text-xs text-slate-500 dark:text-slate-400">
                  Office: [Dhaka Campus Address Placeholder]
                </li>
                <li className="text-xs text-slate-500 dark:text-slate-400">
                  Social: [YouTube · Facebook · LinkedIn Placeholders]
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 EDUVERSE. Phase 1 Public Preview & Marketplace Prototype.</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Terms & Conditions
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('refund')}
                className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Refund Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Public Search Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search EDUVERSE"
        description="Search admission courses, sample faculty profiles, or free study resources."
        maxWidth="max-w-2xl"
      >
        <div className="space-y-5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. Medical, Physics, BUET, Biology PDF..."
              className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
          </div>

          {/* Matched Courses */}
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Courses</p>
            {searchResults.matchedCourses.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">No matching courses found.</p>
            ) : (
              <div className="space-y-1.5">
                {searchResults.matchedCourses.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/courses/${course.id}`);
                    }}
                    className="w-full flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2.5 text-left hover:border-[#176B9A] dark:hover:border-[#20B8C5] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{course.title}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {course.isFree ? 'Free Starter' : `৳${course.priceBdt.toLocaleString()}`} · {course.totalLessons} lessons
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Matched Teachers & Resources */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Teachers</p>
              <div className="space-y-1.5">
                {searchResults.matchedTeachers.map((ins) => (
                  <button
                    key={ins.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/teachers/${ins.id}`);
                    }}
                    className="w-full flex items-center gap-2.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-left hover:border-[#176B9A] dark:hover:border-[#20B8C5] transition-colors cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 text-[#8A68E8] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{ins.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{ins.subjectEn}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Free Resources</p>
              <div className="space-y-1.5">
                {searchResults.matchedResources.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/resources?category=${encodeURIComponent(res.category)}`);
                    }}
                    className="w-full flex items-center gap-2.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-left hover:border-[#176B9A] dark:hover:border-[#20B8C5] transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#20B8C5] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{res.title}</p>
                      <p className="text-[11px] text-slate-500 truncate">{res.category} · {res.type}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Legal & Policy Modal */}
      <Modal
        open={activePolicy !== null}
        onClose={() => setActivePolicy(null)}
        title={activePolicy ? LEGAL_COPY[activePolicy].title : ''}
        description={activePolicy ? LEGAL_COPY[activePolicy].updated : ''}
        maxWidth="max-w-xl"
      >
        {activePolicy && (
          <div className="space-y-4">
            {LEGAL_COPY[activePolicy].sections.map((sec) => (
              <div key={sec.heading} className="rounded-xl border border-slate-200 dark:border-white/10 p-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{sec.heading}</h4>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
