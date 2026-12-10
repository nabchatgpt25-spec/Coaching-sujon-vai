import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  ChevronDown,
  Clock,
  FileText,
  GraduationCap,
  Headphones,
  Layers,
  PlayCircle,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  COURSES,
  DEMO_RESULTS_SHOWCASE,
  DEMO_TESTIMONIALS,
  FAQ_ITEMS,
  FREE_RESOURCES,
  HERO_IMAGE_URL,
  INSTRUCTORS,
  PLATFORM_OUTCOMES,
} from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { AcademicTrack } from '../../types/eduverse';
import { CourseCard, MediaFrame, PageMeta } from '../../components/ui';

export function HomePage() {
  const { language, copy } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredCourses = COURSES.filter((c) => c.featured).slice(0, 3);

  const majorTracks: {
    track: Exclude<AcademicTrack, 'hsc'>;
    description: string;
    subjects: string;
  }[] = [
    {
      track: 'medical',
      description:
        'Line-by-line NCTB Biology mastery paired with high-speed 100-MCQ negative-marking practice for MBBS and Dental entrance tests.',
      subjects:
        language === 'bn'
          ? 'জীববিজ্ঞান · রসায়ন · পদার্থবিজ্ঞান · ইংরেজি ও সাধারণ জ্ঞান'
          : 'Biology · Chemistry · Physics · English · General Knowledge',
    },
    {
      track: 'engineering',
      description:
        'Deep analytical derivations, written problem solving, and timed MCQ accuracy drills built for BUET, CKRUET, and IUT.',
      subjects:
        language === 'bn'
          ? 'পদার্থবিজ্ঞান · উচ্চতর গণিত · রসায়ন (লিখিত ও এমসিকিউ)'
          : 'Physics · Higher Mathematics · Chemistry (Written + MCQ)',
    },
    {
      track: 'university',
      description:
        'Calculator-free problem solving, concise written practice, and balanced qualifying tests for DU Ka/Kha and GST clusters.',
      subjects:
        language === 'bn'
          ? 'পদার্থবিজ্ঞান · রসায়ন · গণিত · জীববিজ্ঞান · বাংলা ও ইংরেজি'
          : 'Physics · Chemistry · Math · Biology · Bangla & English',
    },
  ];

  const hscCourseCount = COURSES.filter((c) => c.track === 'hsc').length;

  const whyPillars = [
    {
      icon: GraduationCap,
      title: 'Expert-Led Courses',
      desc: 'Structured lectures following a Course → Subject → Chapter → Module → Lesson pathway.',
    },
    {
      icon: Clock,
      title: 'Smart Examination System',
      desc: 'Timed chapter tests and full-syllabus model exams with real negative-marking simulation.',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Learning Assistance',
      desc: 'Bilingual concept explanations and guided doubt support inside the Student Portal.',
    },
    {
      icon: CalendarCheck,
      title: 'Personalized Study Planning',
      desc: 'Actionable daily study tasks and target tracking built around your exam timeline.',
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      desc: 'Subject-wise accuracy breakdowns, time-spent metrics, and score progression charts.',
    },
    {
      icon: Layers,
      title: 'Structured Revision',
      desc: 'Automatic mistake capture and spaced-repetition checklists for high-confusion topics.',
    },
    {
      icon: Users,
      title: 'Student Community',
      desc: 'Track-based Q&A discussions, batch announcements, and focused peer study rooms.',
    },
    {
      icon: Headphones,
      title: 'Continuous Academic Support',
      desc: 'Clear syllabus roadmaps, downloadable notes, and mentor feedback loops.',
    },
  ];

  const journeySteps = [
    {
      step: '01',
      title: 'Choose Your Target',
      desc: 'Pick Medical, Engineering, University, or HSC Science based on your upcoming admission goals.',
    },
    {
      step: '02',
      title: 'Select Your Course',
      desc: 'Explore full batches, crash revisions, model test packs, or free starter modules.',
    },
    {
      step: '03',
      title: 'Learn and Practice',
      desc: 'Watch structured lessons, read concise study notes, and take timed negative-marked tests.',
    },
    {
      step: '04',
      title: 'Track Your Progress',
      desc: 'Review mistake logs, monitor subject accuracy, and refine weak chapters systematically.',
    },
  ];

  return (
    <div className="divide-y divide-slate-200/80 dark:divide-white/10">
      <PageMeta
        title="EDUVERSE — Your Future. Your Campus. | Admission Preparation Platform"
        description="Prepare for Medical, Engineering, University, and HSC exams in Bangladesh with structured courses, timed model tests, and AI-assisted study tools."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: 'EDUVERSE',
          description:
            'AI-powered admission coaching and digital learning ecosystem for Medical, Engineering, University, and HSC students in Bangladesh.',
          slogan: 'Your Future. Your Campus.',
        }}
      />

      {/* A. Hero Section */}
      <section className="py-12 lg:py-20 bg-white dark:bg-[#101827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#176B9A] dark:text-[#20B8C5]">
                EDUVERSE · Your Future. Your Campus.
              </p>
              <h1
                className="mt-4 font-bold tracking-tight text-slate-900 dark:text-white text-balance leading-[1.12] font-display"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)' }}
              >
                {copy.heroTitle}
              </h1>
              <p className="mt-5 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {copy.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/dashboard/exams"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#172235] hover:bg-slate-50 dark:hover:bg-[#1c2940] text-slate-900 dark:text-white px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.heroSecondaryCta}</span>
                </Link>
              </div>
              <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
                Medical · Engineering · University Ka/Kha/GST · HSC Academic Programs
              </p>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <MediaFrame
                src={HERO_IMAGE_URL}
                alt="EDUVERSE digital campus and structured learning environment"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                fallbackTitle="EDUVERSE Digital Learning Campus"
              />
            </div>
          </div>

          {/* Platform Blueprint Preview Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PLATFORM_OUTCOMES.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#172235] p-5"
              >
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white tabular-nums font-mono">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. Academic Tracks Section */}
      <section id="programs" className="py-16 bg-[#F5F7FB] dark:bg-[#0D1523]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                {copy.tracksHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Focused subject pathways aligned with NCTB textbooks and national admission exam blueprints.
              </p>
            </div>
            <Link
              to="/courses"
              className="text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              View all programs
            </Link>
          </div>

          {/* 3 Major Admission Tracks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {majorTracks.map((item) => {
              const info = TRACK_LABELS[item.track];
              const count = COURSES.filter((c) => c.track === item.track).length;
              return (
                <div
                  key={item.track}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 flex flex-col justify-between hover:border-[#176B9A] dark:hover:border-[#20B8C5]/60 transition-colors"
                >
                  <div>
                    <p className="text-xs font-medium text-[#176B9A] dark:text-[#20B8C5] tabular-nums">
                      {count} {count === 1 ? 'Course Available' : 'Courses Available'} · Demo Catalog
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      {language === 'bn' ? info.bn : info.en}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {language === 'bn' ? info.en : info.bn}
                    </p>
                    <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                      Subjects: {item.subjects}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10">
                    <Link
                      to={`/courses?track=${item.track}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline"
                    >
                      <span>Explore Track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* HSC Academic Option Strip */}
          <div className="mt-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                Board Foundation · {hscCourseCount} Course Available
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? TRACK_LABELS.hsc.bn : TRACK_LABELS.hsc.en} (1st & 2nd Paper)
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Complete HSC Science syllabus coverage with Board Creative Question (CQ) practice and early admission bridges.
              </p>
            </div>
            <Link
              to="/courses?track=hsc"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore HSC Track</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* C. Featured Courses Section (Preserves Exact CourseCard Design) */}
      <section className="py-16 bg-white dark:bg-[#101827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                {copy.featuredCoursesHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Structured admission batches, model test packs, and free starter modules.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                variant="marketplace"
                course={course}
                instructor={INSTRUCTORS.find((i) => i.id === course.instructorId)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. Why EDUVERSE Section */}
      <section className="py-16 bg-[#F5F7FB] dark:bg-[#0D1523]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              {copy.whyHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Every part of the platform connects video lessons, exam simulation, and personalized study analytics into one daily workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5"
                >
                  <Icon className="w-5 h-5 text-[#176B9A] dark:text-[#20B8C5]" />
                  <h3 className="mt-3.5 text-base font-semibold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. How It Works Section */}
      <section className="py-16 bg-white dark:bg-[#101827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              How It Works
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Start structured preparation in four clear steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {journeySteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#172235] p-6"
              >
                <p className="text-xs font-mono font-semibold text-[#176B9A] dark:text-[#20B8C5] tabular-nums">
                  Step {item.step}
                </p>
                <h3 className="mt-2.5 text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Teacher Showcase Section */}
      <section className="py-16 bg-[#F5F7FB] dark:bg-[#0D1523]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                {copy.teachersHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Sample faculty profiles demonstrating subject specialization across Medical, Engineering, University, and HSC tracks.
              </p>
            </div>
            <Link
              to="/teachers"
              className="text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              Meet all instructors
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTRUCTORS.map((ins) => (
              <Link
                key={ins.id}
                to={`/teachers/${ins.id}`}
                className="group rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 flex flex-col justify-between hover:border-[#176B9A] dark:hover:border-[#20B8C5]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    {ins.avatarUrl ? (
                      <img
                        src={ins.avatarUrl}
                        alt={ins.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-[#176B9A]/15 text-[#176B9A] dark:bg-[#20B8C5]/15 dark:text-[#20B8C5] flex items-center justify-center font-semibold text-sm shrink-0">
                        {ins.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-[#176B9A] dark:group-hover:text-[#20B8C5]">
                        {ins.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {language === 'bn' ? ins.subjectBn : ins.subjectEn} · {ins.experienceYears} yrs
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">
                    {ins.institution}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {ins.bio}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 text-xs text-slate-500 flex items-center justify-between">
                  <span>View profile & courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* G. Results & Achievements Showcase (Clearly Labeled Sample/Placeholder) */}
      <section id="results" className="py-16 bg-white dark:bg-[#101827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                Sample Demo Showcase · Placeholder Structure for Future Verified Results
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                {copy.resultsHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Preview how verified student achievements and cohort benchmarks will appear once reviewed and published by academic administrators.
              </p>
            </div>
            <Link
              to="/results"
              className="text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              Open results showcase
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEMO_RESULTS_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#172235] p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.year} · {TRACK_LABELS[item.track].shortEn}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    {item.sampleLearnerLabel}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">
                    {item.achievementSummary}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {item.verificationStatus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Free Learning Resources Section */}
      <section id="resources" className="py-16 bg-[#F5F7FB] dark:bg-[#0D1523]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                Free Learning Resources
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Sample PDF study guides, preview video walkthroughs, interactive MCQ practice, and admission roadmaps.
              </p>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Free Resources</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FREE_RESOURCES.slice(0, 3).map((res) => (
              <Link
                key={res.id}
                to={`/resources?category=${encodeURIComponent(res.category)}`}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 hover:border-[#176B9A] dark:hover:border-[#20B8C5]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{res.category} · {res.type}</span>
                    {res.type === 'Video' ? (
                      <PlayCircle className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5]" />
                    ) : res.type === 'MCQ Practice' ? (
                      <BookOpen className="w-4 h-4 text-[#8A68E8]" />
                    ) : (
                      <FileText className="w-4 h-4 text-[#20B8C5]" />
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-slate-900 dark:text-white">
                    {language === 'bn' ? res.titleBn : res.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {res.summary}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">
                  {res.durationOrPages}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* I. Student Testimonials Section (Clearly Labeled Sample Feedback) */}
      <section className="py-16 bg-white dark:bg-[#101827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Sample Student Feedback · Demo Experience Preview
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              How Students Experience Structured Prep
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEMO_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#172235] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{item.studentLabel}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.cohortLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. FAQ Section */}
      <section id="faq" className="py-16 bg-[#F5F7FB] dark:bg-[#0D1523]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Clear answers about courses, recorded classes, model tests, mobile access, and enrollment.
              </p>
            </div>
            <Link
              to="/faq"
              className="text-sm font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline whitespace-nowrap shrink-0"
            >
              Open full FAQ page
            </Link>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="p-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* K. Final Conversion CTA Section */}
      <section className="py-16 bg-white dark:bg-[#101827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#172235] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                EDUVERSE · Your Future. Your Campus.
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance font-display">
                Your Preparation Deserves a Better Platform.
              </h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Explore structured admission courses, try sample timed MCQ assessments, or create a free demo student account to experience the learning workspace.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/courses"
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Explore Courses
              </Link>
              <Link
                to="/register"
                className="rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#101827] px-5 py-3 text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
