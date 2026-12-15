import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { DEMO_RESULTS_SHOWCASE } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { AcademicTrack } from '../../types/eduverse';
import { EmptyState, PageMeta, SegmentedTabs } from '../../components/ui';

type TrackFilter = 'all' | AcademicTrack;

export function ResultsShowcasePage() {
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');

  const years = ['all', ...Array.from(new Set(DEMO_RESULTS_SHOWCASE.map((r) => r.year)))];

  const filtered = useMemo(() => {
    return DEMO_RESULTS_SHOWCASE.filter((item) => {
      if (yearFilter !== 'all' && item.year !== yearFilter) return false;
      if (trackFilter !== 'all' && item.track !== trackFilter) return false;
      return true;
    });
  }, [yearFilter, trackFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title="Results & Achievements Showcase — Aspire Scholar"
        description="Explore Aspire Scholar's sample results showcase and verification framework for upcoming Medical, Engineering, University, and HSC cohorts."
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
          Sample Demo Showcase · Verified Results Pending Cohort Completion
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          Results & Achievements Showcase
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          To preserve complete academic integrity, <span className="text-[#F5B52E]">Aspire Scholar</span> never fabricates merit positions or student placements. Below is the structured showcase layout reserved for admin-verified cohort outcomes.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <SegmentedTabs<TrackFilter>
          ariaLabel="Filter showcase results by academic track"
          value={trackFilter}
          onChange={setTrackFilter}
          options={[
            { value: 'all', label: 'All Tracks' },
            { value: 'medical', label: 'Medical' },
            { value: 'engineering', label: 'Engineering' },
            { value: 'university', label: 'University' },
            { value: 'hsc', label: 'HSC' },
          ]}
        />

        <select
          aria-label="Filter by cohort year"
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
        >
          {years.map((yr) => (
            <option key={yr} value={yr}>
              {yr === 'all' ? 'All Showcase Cycles' : yr}
            </option>
          ))}
        </select>
      </div>

      {/* Showcase Grid */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            title="No showcase entries match this filter"
            description="Reset the track or year filter to view sample showcase placeholders."
            actionLabel="Reset Filters"
            onAction={() => {
              setYearFilter('all');
              setTrackFilter('all');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span>{item.year} · {TRACK_LABELS[item.track].en}</span>
                    <span className="font-medium text-amber-600 dark:text-amber-400">
                      {item.verificationStatus}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
                    {item.sampleLearnerLabel}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">
                    {item.programTitle}
                  </p>
                  <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                    {item.achievementSummary}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <Info className="w-3.5 h-3.5" /> Demo Placeholder Entry
                  </span>
                  <Link
                    to={`/courses?track=${item.track}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline"
                  >
                    Explore Track <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Future Admin Verification Structure */}
      <div className="mt-12 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          How Verified Results Will Be Published
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
          When official admission cycles conclude, verified student placements follow a three-step moderation pipeline before appearing on this page:
        </p>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: '1. Student Submission & Consent',
              desc: 'Enrolled learners submit official roll verification and explicitly opt in to public showcase display.',
            },
            {
              title: '2. Academic Admin Audit',
              desc: 'Administrators cross-check official merit lists and batch enrollment logs inside the Admin Center.',
            },
            {
              title: '3. Verified Publication',
              desc: 'Only admin-approved records receive verified cohort status and filterable track attribution.',
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#101827] p-4"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{step.title}</span>
              </p>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
