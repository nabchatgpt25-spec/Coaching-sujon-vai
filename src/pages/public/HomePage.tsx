import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Image as ImageIcon,
  Layers,
  Quote,
  Sparkles,
  Target,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  LANDING_FAQ_COPY,
  LANDING_FAQS,
  LANDING_HERO,
  LANDING_PROGRAMS,
  LANDING_PROGRAMS_COPY,
  LANDING_RESULTS_SECTION,
  LANDING_RESULTS_SLIDES,
  LANDING_STORIES,
  LANDING_STORIES_COPY,
  LANDING_TEACHERS,
  LANDING_TEACHERS_COPY,
  LANDING_WHY_US_CARDS,
  LANDING_WHY_US_COPY,
  pickText,
  PROGRAM_FILTER_CHIPS,
  ProgramFilterKey,
} from '../../data/landingData';
import { PageMeta, renderBrandText } from '../../components/ui';

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Aspire Scholar',
  description:
    'HSC, Medical, Engineering, and University admission coaching and digital learning ecosystem in Bangladesh.',
  slogan: 'Your Future. Your Campus.',
};

const POSTER_STYLES = {
  teal: {
    bg: 'from-[#0B3B54] via-[#125673] to-[#0D223A]',
    frameBorder: 'border-[#20B8C5]/55 bg-[#0A2538]/75',
    titleColor: 'text-[#67E8F9]',
    tagBg: 'bg-[#FACC15] text-[#0B1324]',
  },
  orange: {
    bg: 'from-[#4A220B] via-[#7C3510] to-[#1D1528]',
    frameBorder: 'border-[#FB923C]/55 bg-[#2A1308]/75',
    titleColor: 'text-[#FDBA74]',
    tagBg: 'bg-[#FACC15] text-[#0B1324]',
  },
  indigo: {
    bg: 'from-[#281E5D] via-[#3F2E85] to-[#121A34]',
    frameBorder: 'border-[#A78BFA]/55 bg-[#1B1440]/75',
    titleColor: 'text-[#DDD6FE]',
    tagBg: 'bg-[#FACC15] text-[#0B1324]',
  },
  emerald: {
    bg: 'from-[#0D3D38] via-[#125D52] to-[#0D1E31]',
    frameBorder: 'border-[#34D399]/55 bg-[#0A2925]/75',
    titleColor: 'text-[#A7F3D0]',
    tagBg: 'bg-[#FACC15] text-[#0B1324]',
  },
} as const;

export function HomePage() {
  const { language } = useApp();
  const [activeFilter, setActiveFilter] = useState<ProgramFilterKey>('all');
  const [slideIdx, setSlideIdx] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(LANDING_FAQS[0]?.id ?? null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedTeacherIds, setFailedTeacherIds] = useState<Record<string, boolean>>({});
  const [failedStoryIds, setFailedStoryIds] = useState<Record<string, boolean>>({});

  // Auto-advance results slider when not paused and reduced-motion is not requested
  useEffect(() => {
    if (sliderPaused || LANDING_RESULTS_SLIDES.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % LANDING_RESULTS_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [sliderPaused]);

  const filteredPrograms = LANDING_PROGRAMS.filter((prog) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'online' || activeFilter === 'offline') {
      return prog.modes.includes(activeFilter);
    }
    return prog.track === activeFilter;
  });

  const activeSlide = LANDING_RESULTS_SLIDES[slideIdx] ?? LANDING_RESULTS_SLIDES[0];

  const prevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + LANDING_RESULTS_SLIDES.length) % LANDING_RESULTS_SLIDES.length);
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % LANDING_RESULTS_SLIDES.length);
  };

  const renderWhyIcon = (name: (typeof LANDING_WHY_US_CARDS)[number]['iconName']) => {
    if (name === 'layers') return <Layers className="w-5 h-5" />;
    if (name === 'clock') return <Clock className="w-5 h-5" />;
    if (name === 'sparkles') return <Sparkles className="w-5 h-5" />;
    return <Target className="w-5 h-5" />;
  };

  const heroHasPhoto = Boolean(LANDING_HERO.photoPlaceholder.photoUrl) && !heroImgFailed;

  return (
    <div className="divide-y divide-slate-200/80 dark:divide-white/10">
      <PageMeta
        title={pickText(LANDING_HERO.pageTitle, language)}
        description={pickText(LANDING_HERO.pageDescription, language)}
        jsonLd={HOME_JSON_LD}
      />

      {/* SECTION 2: HERO (Split Hero + Centered Stat Pills) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#0B1324]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#176B9A] dark:text-[#20B8C5]">
                {pickText(LANDING_HERO.eyebrow, language)}
              </p>

              <h1
                className="mt-3 font-bold tracking-tight text-slate-900 dark:text-white text-balance leading-[1.18] font-display"
                style={{ fontSize: 'clamp(1.95rem, 4vw, 3.35rem)' }}
              >
                {pickText(LANDING_HERO.headline, language)}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {pickText(LANDING_HERO.subtext, language)}
              </p>

              {/* 3 Short Benefit Points */}
              <ul className="mt-6 space-y-2.5">
                {LANDING_HERO.benefits.map((benefit) => (
                  <li
                    key={benefit.en}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
                    <span>{pickText(benefit, language)}</span>
                  </li>
                ))}
              </ul>

              {/* Primary (Orange) + Secondary (Teal) CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
                <a
                  href="#programs"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white px-6 py-3.5 sm:px-8 sm:py-4 text-base sm:text-lg leading-none font-bold tracking-tight shadow-lg shadow-[#F97316]/30 hover:shadow-xl hover:shadow-[#F97316]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[52px] sm:min-h-[56px]"
                >
                  <span>{pickText(LANDING_HERO.primaryCta, language)}</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>

                <Link
                  to="/dashboard/exams"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-[#176B9A] dark:border-[#20B8C5] bg-[#176B9A]/10 dark:bg-[#20B8C5]/15 hover:bg-[#176B9A] hover:text-white dark:hover:bg-[#20B8C5] dark:hover:text-[#0B1324] text-[#176B9A] dark:text-[#20B8C5] px-6 py-3.5 sm:px-8 sm:py-4 text-base sm:text-lg leading-none font-bold tracking-tight shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[52px] sm:min-h-[56px]"
                >
                  <span>{pickText(LANDING_HERO.secondaryCta, language)}</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Teacher / Classroom Photo */}
            <div className="lg:col-span-5 flex items-center lg:items-stretch min-w-0">
              {heroHasPhoto ? (
                <div className="w-full aspect-[4/5] max-h-[420px] sm:aspect-[4/3] sm:max-h-[440px] lg:aspect-auto lg:h-full lg:max-h-[480px] overflow-hidden rounded-2xl border border-slate-200 dark:border-[#20B8C5]/30 bg-[#131F35] shadow-lg">
                  <img
                    src={LANDING_HERO.photoPlaceholder.photoUrl}
                    alt={pickText(LANDING_HERO.photoPlaceholder.title, language)}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover object-[50%_22%]"
                  />
                </div>
              ) : (
                <div className="relative w-full min-h-[240px] sm:min-h-[300px] lg:h-full rounded-2xl border border-dashed border-[#176B9A]/40 dark:border-[#20B8C5]/35 bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-[#131F35] dark:via-[#0F192D] dark:to-[#0A1120] p-6 sm:p-8 flex flex-col items-center justify-center text-center overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20 dark:opacity-15 pointer-events-none"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 1px 1px, rgba(32,184,197,0.5) 1px, transparent 0)',
                      backgroundSize: '22px 22px',
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center max-w-xs">
                    <div className="w-14 h-14 rounded-2xl border border-[#176B9A]/25 dark:border-[#20B8C5]/30 bg-white dark:bg-[#0B1324] flex items-center justify-center text-[#176B9A] dark:text-[#20B8C5] shadow-sm">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <p className="mt-4 font-mono text-xs font-semibold text-[#F97316]">
                      {pickText(LANDING_HERO.photoPlaceholder.badge, language)}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100 font-display">
                      {renderBrandText(pickText(LANDING_HERO.photoPlaceholder.title, language))}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {pickText(LANDING_HERO.photoPlaceholder.hint, language)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Apar's-style Centered Stat Pills */}
          <div className="mt-10 sm:mt-12 pt-8 border-t border-slate-200/80 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {LANDING_HERO.statPills.map((pill) => (
                <div
                  key={pill.label.en}
                  className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#131F35] px-4 py-2 text-xs sm:text-sm"
                >
                  <span className="font-mono font-bold tabular-nums text-[#F97316]">
                    {pill.value}
                  </span>
                  <span className="text-slate-700 dark:text-slate-200 font-medium">
                    {pickText(pill.label, language)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RESULTS BANNER SLIDER (Udvash-inspired Bold Banner) */}
      <section id="results" className="py-12 sm:py-16 bg-slate-50 dark:bg-[#0E172B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              {pickText(LANDING_RESULTS_SECTION.heading, language)}
            </h2>
            <Link
              to="/results"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{pickText(LANDING_RESULTS_SECTION.ctaLabel, language)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            onMouseEnter={() => setSliderPaused(true)}
            onMouseLeave={() => setSliderPaused(false)}
            className="relative rounded-2xl border border-slate-200 dark:border-[#20B8C5]/25 bg-white dark:bg-[#131F35] px-5 py-8 sm:px-10 sm:py-12 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-[#20B8C5]/10 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <button
                type="button"
                onClick={prevSlide}
                aria-label={pickText(LANDING_RESULTS_SECTION.prevLabel, language)}
                className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1324] text-slate-700 dark:text-slate-200 hover:border-[#20B8C5] hover:text-[#20B8C5] transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div aria-live="polite" className="flex-1 text-center max-w-2xl mx-auto space-y-3 min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                  {pickText(activeSlide.trackTag, language)}
                </p>

                <p
                  className="font-mono font-bold tracking-tight tabular-nums text-[#F97316] leading-none"
                  style={{ fontSize: 'clamp(2.5rem, 7vw, 4.75rem)' }}
                >
                  {activeSlide.bigNumber}
                </p>

                <h3 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white font-display text-balance">
                  {pickText(activeSlide.headline, language)}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {pickText(activeSlide.subline, language)}
                </p>
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label={pickText(LANDING_RESULTS_SECTION.nextLabel, language)}
                className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1324] text-slate-700 dark:text-slate-200 hover:border-[#20B8C5] hover:text-[#20B8C5] transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Arrow Controls + Slide Indicator Dots */}
            <div className="relative z-10 mt-7 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label={pickText(LANDING_RESULTS_SECTION.prevLabel, language)}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1324] text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {LANDING_RESULTS_SLIDES.map((slide, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`${pickText(slide.trackTag, language)}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        active
                          ? 'w-8 bg-[#F97316]'
                          : 'w-2.5 bg-slate-300 dark:bg-white/20 hover:bg-slate-400 dark:hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label={pickText(LANDING_RESULTS_SECTION.nextLabel, language)}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0B1324] text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PROGRAMS (Retina Filter Chips + Udvash Poster Cards) */}
      <section id="programs" className="py-14 sm:py-18 bg-white dark:bg-[#0B1324]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
              {pickText(LANDING_PROGRAMS_COPY.heading, language)}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {pickText(LANDING_PROGRAMS_COPY.subtitle, language)}
            </p>
          </div>

          {/* Interactive Filter Chips: All, Medical, Engineering, University, HSC, Online, Offline */}
          <div
            role="group"
            aria-label={language === 'bn' ? 'প্রোগ্রাম ফিল্টার' : 'Program filters'}
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {PROGRAM_FILTER_CHIPS.map((chip) => {
              const active = activeFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(chip.key)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-[#176B9A] dark:bg-[#20B8C5] text-white dark:text-[#0B1324] font-semibold'
                      : 'border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#131F35] text-slate-700 dark:text-slate-200 hover:border-[#20B8C5]/50'
                  }`}
                >
                  {pickText(chip.label, language)}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{LANDING_PROGRAMS_COPY.showingCount[language](filteredPrograms.length)}</span>
            <Link
              to="/courses"
              className="font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline inline-flex items-center gap-1"
            >
              <span>{pickText(LANDING_PROGRAMS_COPY.viewAllLink, language)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Program Cards Grid */}
          {filteredPrograms.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-white/15 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {pickText(LANDING_PROGRAMS_COPY.emptyState, language)}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program) => {
                const poster = POSTER_STYLES[program.posterAccent];
                return (
                  <article
                    key={program.id}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#176B9A]/60 dark:hover:border-[#20B8C5]/55"
                  >
                    <div>
                      {/* Poster-Style Header */}
                      <div
                        className={`relative bg-gradient-to-br ${poster.bg} px-5 pt-10 pb-6 text-center overflow-hidden`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-20 pointer-events-none"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.45) 1px, transparent 0)',
                            backgroundSize: '18px 18px',
                          }}
                        />

                        {/* Batch Tag */}
                        <span
                          className={`absolute top-3 left-3 rounded px-2 py-0.5 text-[11px] font-bold tracking-tight ${poster.tagBg}`}
                        >
                          {pickText(program.batchTag, language)}
                        </span>

                        <div
                          className={`relative z-10 mx-auto max-w-[260px] rounded-xl border px-4 py-3 ${poster.frameBorder}`}
                        >
                          <p
                            className={`text-2xl sm:text-3xl font-bold tracking-tight font-display ${poster.titleColor}`}
                          >
                            {pickText(program.posterBigTitle, language)}
                          </p>
                          <p className="mt-1 inline-block rounded bg-[#0B1324]/80 px-2.5 py-0.5 text-xs font-semibold text-white">
                            {pickText(program.posterSubtitle, language)}
                          </p>
                        </div>

                        <p className="relative z-10 mt-2.5 text-xs font-medium text-white/85">
                          {pickText(program.posterModeLabel, language)}
                        </p>
                      </div>

                      {/* Card Body: Title + 4-5 Features */}
                      <div className="p-5 sm:p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display leading-snug">
                          {pickText(program.title, language)}
                        </h3>

                        <ul className="mt-4 space-y-2.5">
                          {program.features.slice(0, 5).map((feat) => (
                            <li
                              key={feat.en}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                            >
                              <Check className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
                              <span>{pickText(feat, language)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Fee & Enroll Button */}
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                          {pickText(LANDING_PROGRAMS_COPY.feePrefix, language)}
                        </span>
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-[#F97316]">
                            {pickText(program.fee, language)}
                          </span>
                          {program.regularFee && (
                            <span className="text-xs font-mono text-slate-400 line-through">
                              {pickText(program.regularFee, language)}
                            </span>
                          )}
                        </div>
                      </div>

                      <Link
                        to={`/courses/${program.linkedCourseId}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                      >
                        <span>{pickText(LANDING_PROGRAMS_COPY.enrollBtn, language)}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: WHY US (4 Cards) */}
      <section className="py-14 sm:py-18 bg-slate-50 dark:bg-[#0E172B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
              {renderBrandText(pickText(LANDING_WHY_US_COPY.heading, language))}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {pickText(LANDING_WHY_US_COPY.subtitle, language)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LANDING_WHY_US_CARDS.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl border border-[#2F6E61] dark:border-white/15 bg-[#3E8E7E] p-6 transition-colors hover:border-white/40"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center">
                  {renderWhyIcon(card.iconName)}
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-white font-display">
                  {pickText(card.title, language)}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed">
                  {pickText(card.description, language)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: TEACHER SECTION (Photo, Name, Qualification, Experience) */}
      <section id="teachers" className="py-14 sm:py-18 bg-white dark:bg-[#0B1324]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                {pickText(LANDING_TEACHERS_COPY.heading, language)}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                {pickText(LANDING_TEACHERS_COPY.subtitle, language)}
              </p>
            </div>
            <Link
              to="/teachers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{pickText(LANDING_TEACHERS_COPY.viewAll, language)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            className={
              LANDING_TEACHERS.length === 1
                ? 'max-w-sm mx-auto'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'
            }
          >
            {LANDING_TEACHERS.map((teacher) => {
              const hasPhoto = Boolean(teacher.photoUrl) && !failedTeacherIds[teacher.id];
              return (
                <div
                  key={teacher.id}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131F35] overflow-hidden flex flex-col transition-colors hover:border-[#176B9A]/50 dark:hover:border-[#20B8C5]/50"
                >
                  {/* Photo or Initials Avatar */}
                  <div className="aspect-[4/3] w-full bg-slate-200/70 dark:bg-[#0E182B] border-b border-slate-200 dark:border-white/10 flex flex-col items-center justify-center p-4 text-center">
                    {hasPhoto ? (
                      <img
                        src={teacher.photoUrl}
                        alt={pickText(teacher.name, language)}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedTeacherIds((prev) => ({ ...prev, [teacher.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-2xl bg-[#176B9A] text-white flex items-center justify-center font-bold text-2xl shadow-md">
                        {teacher.initials}
                      </div>
                    )}
                  </div>

                  {/* Name, Qualification, Experience */}
                  <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                        {pickText(teacher.subject, language)}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white font-display">
                        {pickText(teacher.name, language)}
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <p>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {pickText(LANDING_TEACHERS_COPY.qualificationLabel, language)}{' '}
                        </span>
                        {pickText(teacher.qualification, language)}
                      </p>
                      <p className="flex items-center gap-1.5 font-medium text-[#F97316] tabular-nums">
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {pickText(LANDING_TEACHERS_COPY.experienceLabel, language)}{' '}
                          {pickText(teacher.experience, language)}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: STUDENT SUCCESS STORIES */}
      <section className="py-14 sm:py-18 bg-slate-50 dark:bg-[#0E172B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              {pickText(LANDING_STORIES_COPY.heading, language)}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">
              {pickText(LANDING_STORIES_COPY.subtitle, language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LANDING_STORIES.map((story) => {
              const hasPhoto = Boolean(story.photoUrl) && !failedStoryIds[story.id];
              return (
                <div
                  key={story.id}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <Quote className="w-6 h-6 text-[#176B9A] dark:text-[#20B8C5] opacity-80" />
                    <p className="mt-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {pickText(story.quote, language)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-3">
                    {hasPhoto ? (
                      <img
                        src={story.photoUrl}
                        alt={pickText(story.studentName, language)}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedStoryIds((prev) => ({ ...prev, [story.id]: true }))
                        }
                        className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-white/15 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full border border-slate-300 dark:border-[#20B8C5]/30 bg-slate-100 dark:bg-[#0B1324] flex items-center justify-center text-[10px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        {pickText(LANDING_STORIES_COPY.photoLabel, language)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {pickText(story.studentName, language)}
                      </p>
                      <p className="text-xs font-semibold text-[#F97316] truncate">
                        {pickText(story.achievement, language)}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {pickText(story.batch, language)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section id="faq" className="py-14 sm:py-18 bg-white dark:bg-[#0B1324]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                {pickText(LANDING_FAQ_COPY.heading, language)}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {pickText(LANDING_FAQ_COPY.subtitle, language)}
              </p>
            </div>
            <Link
              to="/faq"
              className="text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              {pickText(LANDING_FAQ_COPY.viewAll, language)}
            </Link>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131F35]">
            {LANDING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="p-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer min-h-[40px]"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white font-display">
                      {renderBrandText(pickText(faq.question, language))}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {renderBrandText(pickText(faq.answer, language))}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
