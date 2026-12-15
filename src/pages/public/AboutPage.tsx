import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, Compass, Layers, Sparkles } from 'lucide-react';
import { PageMeta } from '../../components/ui';

export function AboutPage() {
  const pillars = [
    {
      icon: Layers,
      title: 'Structured Curriculum Architecture',
      desc: 'Every program follows a disciplined Course → Subject → Chapter → Module → Lesson flow so students never feel lost inside hundreds of unorganized videos.',
    },
    {
      icon: BarChart3,
      title: 'Assessment-Driven Mastery',
      desc: 'Timed negative-marking exams and automatic mistake notebooks convert passive watching into measurable exam-hall readiness.',
    },
    {
      icon: Sparkles,
      title: 'Bilingual AI Study Support',
      desc: 'English and Bangla subject terminology paired with AI-assisted concept clarification helps students across every district understand tough topics faster.',
    },
    {
      icon: Compass,
      title: 'Nationwide Accessibility',
      desc: 'Built to bring structured Medical, Engineering, University, and HSC preparation to students anywhere in Bangladesh on desktop or mobile.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <PageMeta
        title="About Aspire Scholar — Mission, Vision & Digital Learning Philosophy"
        description="Learn about Aspire Scholar's mission to deliver structured Medical, Engineering, University, and HSC preparation across Bangladesh."
      />

      {/* Mission Hero */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-8 sm:p-12">
        <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
          About <span className="text-[#F5B52E]">Aspire Scholar</span> · Your Future. Your Campus.
        </p>
        <h1 className="mt-2 mx-auto text-center text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white max-w-3xl text-balance font-display">
          Building a Complete Digital Learning Ecosystem for Bangladesh.
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          <span className="text-[#F5B52E]">Aspire Scholar</span> is designed around a straightforward idea: ambitious HSC and admission candidates across Bangladesh deserve structured instruction, realistic exam simulation, and clear academic feedback—regardless of where they live.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Preview Student Portal</span>
          </Link>
        </div>
      </section>

      {/* Vision & Why Structured Digital Learning Matters */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-7">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Vision for Education in Bangladesh
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            For decades, specialized Medical, Engineering, and University admission coaching has been concentrated in major urban hubs. Students outside metro areas often face fragmented notes, uneven test quality, and high relocation costs.
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <span className="text-[#F5B52E]">Aspire Scholar</span> connects structured courses, bilingual subject clarity, interactive testing, and personalized study planning in a single scalable workspace engineered to support thousands of learners simultaneously.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-7">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Why Structured Digital Learning Matters
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Watching scattered recorded videos without checkpoints creates false confidence. Real exam readiness comes from pairing concise concept instruction with timed practice, immediate error analysis, and spaced revision.
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            By integrating lessons, PDFs, negative-marked MCQ tests, and mistake tracking into one connected platform, every hour a student invests produces clear, trackable academic progress.
          </p>
        </div>
      </section>

      {/* Learning Philosophy Pillars */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 font-display">
          Learning Philosophy & Platform Ecosystem
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5"
              >
                <Icon className="w-5 h-5 text-[#176B9A] dark:text-[#20B8C5]" />
                <h3 className="mt-3.5 text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
