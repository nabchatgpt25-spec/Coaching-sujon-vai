import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INSTRUCTORS } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { AcademicTrack } from '../../types/eduverse';
import { EmptyState, PageMeta, SearchInput, SegmentedTabs } from '../../components/ui';

type TrackFilter = 'all' | AcademicTrack;

export function TeachersPage() {
  const { language, courses } = useApp();
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');

  const subjects = ['all', ...Array.from(new Set(INSTRUCTORS.map((i) => i.subjectEn)))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSTRUCTORS.filter((ins) => {
      if (subjectFilter !== 'all' && ins.subjectEn !== subjectFilter) return false;
      if (trackFilter !== 'all' && !ins.tracks.includes(trackFilter)) return false;
      if (!q) return true;
      return (
        ins.name.toLowerCase().includes(q) ||
        ins.subjectEn.toLowerCase().includes(q) ||
        ins.subjectBn.toLowerCase().includes(q) ||
        ins.bio.toLowerCase().includes(q)
      );
    });
  }, [query, subjectFilter, trackFilter]);

  const reset = () => {
    setQuery('');
    setSubjectFilter('all');
    setTrackFilter('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title="Teachers & Faculty Showcase — EDUVERSE"
        description="Explore sample subject faculty profiles across Medical, Engineering, University, and HSC preparation tracks on EDUVERSE."
      />

      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
          Sample Faculty Directory · Demo Profiles
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          Academic Faculty Showcase
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Browse sample subject specialists by admission track and subject area. Verified faculty rosters will be published upon cohort launch.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <SegmentedTabs<TrackFilter>
          ariaLabel="Filter teachers by academic track"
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

        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teacher by name..."
            className="flex-1 sm:w-64 sm:flex-initial"
          />

          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
          >
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub === 'all' ? 'All Subjects' : sub}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            title="No teachers match your search"
            description="Reset the subject or track filter to view all sample faculty profiles."
            actionLabel="Reset Filters"
            onAction={reset}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((ins) => {
              const assignedCount = courses.filter((c) =>
                ins.tracks.includes(c.category.toLowerCase() as AcademicTrack)
              ).length;
              return (
                <Link
                  key={ins.id}
                  to={`/teachers/${ins.id}`}
                  className="group rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 flex flex-col justify-between hover:border-[#176B9A] dark:hover:border-[#20B8C5]/60 transition-colors"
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
                        <div className="w-12 h-12 rounded-xl bg-[#176B9A] text-white flex items-center justify-center font-semibold text-sm shrink-0">
                          {ins.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-[#176B9A] dark:group-hover:text-[#20B8C5]">
                          {ins.name}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {language === 'bn' ? ins.subjectBn : ins.subjectEn} · {ins.experienceYears} yrs
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">
                      {ins.institution}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ins.bio}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      Tracks: {ins.tracks.map((t) => TRACK_LABELS[t].shortEn).join(' · ')}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="tabular-nums">{assignedCount} assigned courses</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                      Profile <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
