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
  const isBn = language === 'bn';
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');

  const hasMultipleTeachers = INSTRUCTORS.length > 1;
  const subjects = ['all', ...Array.from(new Set(INSTRUCTORS.map((i) => i.subjectEn)))];

  const filtered = useMemo(() => {
    if (!hasMultipleTeachers) return INSTRUCTORS;
    const q = query.trim().toLowerCase();
    return INSTRUCTORS.filter((ins) => {
      if (subjectFilter !== 'all' && ins.subjectEn !== subjectFilter) return false;
      if (trackFilter !== 'all' && !ins.tracks.includes(trackFilter)) return false;
      if (!q) return true;
      return (
        ins.name.toLowerCase().includes(q) ||
        (ins.nameBn?.toLowerCase().includes(q) ?? false) ||
        ins.subjectEn.toLowerCase().includes(q) ||
        ins.subjectBn.toLowerCase().includes(q) ||
        ins.bio.toLowerCase().includes(q)
      );
    });
  }, [hasMultipleTeachers, query, subjectFilter, trackFilter]);

  const reset = () => {
    setQuery('');
    setSubjectFilter('all');
    setTrackFilter('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <PageMeta
        title={isBn ? 'আমাদের শিক্ষক — Aspire Scholar' : 'Our Teacher — Aspire Scholar'}
        description={
          isBn
            ? 'Aspire Scholar-এর শিক্ষক পরিচিতি। শীঘ্রই আরও অভিজ্ঞ শিক্ষকমণ্ডলী আমাদের সাথে যুক্ত হবেন।'
            : 'Meet our Aspire Scholar teacher. More subject teachers will join our faculty soon.'
        }
      />

      <div className={hasMultipleTeachers ? 'max-w-2xl' : 'max-w-2xl mx-auto text-center'}>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          {isBn ? 'আমাদের শিক্ষক' : 'Our Teacher'}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {isBn
            ? 'শীঘ্রই আরও অভিজ্ঞ শিক্ষকমণ্ডলী আমাদের টিমে যুক্ত হবেন।'
            : 'More teachers will join our faculty soon.'}
        </p>
      </div>

      {/* Filters (hidden while only one teacher is listed) */}
      {hasMultipleTeachers && (
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
          <SegmentedTabs<TrackFilter>
            ariaLabel={isBn ? 'ট্র্যাক অনুযায়ী ফিল্টার' : 'Filter teachers by academic track'}
            value={trackFilter}
            onChange={setTrackFilter}
            options={[
              { value: 'all', label: isBn ? 'সকল' : 'All Tracks' },
              { value: 'medical', label: isBn ? 'মেডিকেল' : 'Medical' },
              { value: 'engineering', label: isBn ? 'ইঞ্জিনিয়ারিং' : 'Engineering' },
              { value: 'university', label: isBn ? 'বিশ্ববিদ্যালয়' : 'University' },
              { value: 'hsc', label: isBn ? 'এইচএসসি' : 'HSC' },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isBn ? 'শিক্ষকের নাম খুঁজুন...' : 'Search teacher by name...'}
              className="flex-1 sm:w-64 sm:flex-initial"
            />

            <select
              aria-label={isBn ? 'বিষয় অনুযায়ী ফিল্টার' : 'Filter by subject'}
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === 'all' ? (isBn ? 'সকল বিষয়' : 'All Subjects') : sub}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Teacher Card(s) */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            title={isBn ? 'কোনো শিক্ষক পাওয়া যায়নি' : 'No teachers match your search'}
            description={
              isBn
                ? 'ফিল্টার রিসেট করে আবার চেষ্টা করুন।'
                : 'Reset the subject or track filter to view available teacher profiles.'
            }
            actionLabel={isBn ? 'ফিল্টার রিসেট' : 'Reset Filters'}
            onAction={reset}
          />
        ) : (
          <div
            className={
              filtered.length === 1
                ? 'max-w-md mx-auto'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
            }
          >
            {filtered.map((ins) => {
              const displayName = isBn && ins.nameBn ? ins.nameBn : ins.name;
              const displaySubject = isBn ? ins.subjectBn : ins.subjectEn;
              const displayExperience = isBn
                ? ins.experienceBn ?? `${ins.experienceYears} বছরের অভিজ্ঞতা`
                : ins.experienceEn ?? `${ins.experienceYears} yrs`;
              const displayInstitution =
                isBn && ins.institutionBn ? ins.institutionBn : ins.institution;
              const displayBio = isBn && ins.bioBn ? ins.bioBn : ins.bio;
              const displayTracks =
                ins.tracks.length > 0
                  ? ins.tracks
                      .map((t) => (isBn ? TRACK_LABELS[t].shortBn : TRACK_LABELS[t].shortEn))
                      .join(' · ')
                  : isBn
                  ? ins.tracksPlaceholderBn ?? '[ব্যাচ / ট্র্যাক — এখানে লিখুন]'
                  : ins.tracksPlaceholderEn ?? '[TRACKS PLACEHOLDER]';

              const assignedCount = courses.filter((c) => {
                const nameMatch =
                  c.instructorName?.toLowerCase() === ins.name.toLowerCase() ||
                  (ins.nameBn ? c.instructorName === ins.nameBn : false);
                const trackMatch =
                  ins.tracks.length > 0 &&
                  ins.tracks.includes(c.category.toLowerCase() as AcademicTrack);
                return nameMatch || trackMatch;
              }).length;

              return (
                <Link
                  key={ins.id}
                  to={`/teachers/${ins.id}`}
                  className="group rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 sm:p-6 flex flex-col justify-between hover:border-[#176B9A] dark:hover:border-[#20B8C5]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      {ins.avatarUrl ? (
                        <img
                          src={ins.avatarUrl}
                          alt={displayName}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-[#176B9A] text-white flex items-center justify-center font-bold text-base shrink-0">
                          {ins.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white break-words group-hover:text-[#176B9A] dark:group-hover:text-[#20B8C5]">
                          {displayName}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 break-words">
                          {displaySubject} · {displayExperience}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5] break-words">
                      {displayInstitution}
                    </p>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                      {displayBio}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 break-words">
                      {isBn ? 'ট্র্যাক:' : 'Tracks:'} {displayTracks}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-3.5 border-t border-slate-100 dark:border-white/10 flex items-center text-xs text-slate-500 dark:text-slate-400 ${
                      assignedCount > 0 ? 'justify-between' : 'justify-end'
                    }`}
                  >
                    {assignedCount > 0 && (
                      <span className="tabular-nums">
                        {isBn ? `${assignedCount}টি কোর্স` : `${assignedCount} assigned course(s)`}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                      <span>{isBn ? 'প্রোফাইল দেখুন' : 'Profile'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
