import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, PlayCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FREE_RESOURCES } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { FreeResourceItem, ResourceCategory, ResourceType } from '../../types/eduverse';
import { EmptyState, Modal, PageMeta, SearchInput } from '../../components/ui';

const CATEGORIES: ('All' | ResourceCategory)[] = [
  'All',
  'Biology',
  'Chemistry',
  'Physics',
  'Mathematics',
  'English',
  'General Knowledge',
  'Admission Guides',
];

const TYPES: ('All' | ResourceType)[] = [
  'All',
  'PDF',
  'Video',
  'MCQ Practice',
  'Article',
  'Study Guide',
];

export function ResourcesPage() {
  const { language } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCat = searchParams.get('category') as ResourceCategory | null;

  const [category, setCategory] = useState<'All' | ResourceCategory>(
    urlCat && CATEGORIES.includes(urlCat) ? urlCat : 'All'
  );
  const [typeFilter, setTypeFilter] = useState<'All' | ResourceType>('All');
  const [query, setQuery] = useState('');
  const [selectedResource, setSelectedResource] = useState<FreeResourceItem | null>(null);

  useEffect(() => {
    if (urlCat && CATEGORIES.includes(urlCat)) {
      setCategory(urlCat);
    }
  }, [urlCat]);

  const handleCategoryChange = (next: 'All' | ResourceCategory) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'All') {
      params.delete('category');
    } else {
      params.set('category', next);
    }
    setSearchParams(params, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FREE_RESOURCES.filter((res) => {
      if (category !== 'All' && res.category !== category) return false;
      if (typeFilter !== 'All' && res.type !== typeFilter) return false;
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.titleBn.toLowerCase().includes(q) ||
        res.summary.toLowerCase().includes(q) ||
        res.category.toLowerCase().includes(q)
      );
    });
  }, [category, typeFilter, query]);

  const reset = () => {
    handleCategoryChange('All');
    setTypeFilter('All');
    setQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title="Free Learning Resources — Aspire Scholar | Biology, Physics, Chemistry & Admission Guides"
        description="Explore free sample study PDFs, preview video classes, interactive MCQ practice sets, and admission guides for Bangladesh HSC and admission students."
      />

      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
          Open Access Library · Sample Previews
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          Free Learning Resources
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Preview sample study guides, video walkthroughs, interactive MCQ drills, and admission planning roadmaps across major science subjects.
        </p>
      </div>

      {/* Category & Type Filters */}
      <div className="mt-8 space-y-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#176B9A] text-white'
                    : 'border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search study sheets, MCQ sets, or guides..."
            className="sm:w-80"
          />

          <select
            aria-label="Filter by resource format"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'All' | ResourceType)}
            className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Resource Formats' : t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Resource Cards */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            title="No free resources match your filters"
            description="Try clearing the search query or selecting another subject category."
            actionLabel="Show All Resources"
            onAction={reset}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((res) => (
              <div
                key={res.id}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {res.category} · {res.type} · {TRACK_LABELS[res.track].shortEn}
                    </span>
                    {res.type === 'Video' ? (
                      <PlayCircle className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5]" />
                    ) : res.type === 'MCQ Practice' ? (
                      <BookOpen className="w-4 h-4 text-[#8A68E8]" />
                    ) : (
                      <FileText className="w-4 h-4 text-[#20B8C5]" />
                    )}
                  </div>
                  <h2 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? res.titleBn : res.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {res.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {res.durationOrPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedResource(res)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
                  >
                    <span>Preview Material</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Resource Preview Modal */}
      <Modal
        open={selectedResource !== null}
        onClose={() => setSelectedResource(null)}
        title={selectedResource ? (language === 'bn' ? selectedResource.titleBn : selectedResource.title) : ''}
        description={selectedResource ? `${selectedResource.category} · ${selectedResource.type} · Sample Demo Resource` : ''}
      >
        {selectedResource && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedResource.summary}
            </p>
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#101827] p-4">
              <p className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                Included Topics & Highlights
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {selectedResource.previewHighlights.map((hl) => (
                  <li key={hl}>· {hl}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              {selectedResource.type === 'MCQ Practice' && (
                <Link
                  to="/dashboard/exams"
                  onClick={() => setSelectedResource(null)}
                  className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold"
                >
                  Open Interactive Exam Simulator
                </Link>
              )}
              {selectedResource.linkedCourseId && (
                <Link
                  to={`/courses/${selectedResource.linkedCourseId}`}
                  onClick={() => setSelectedResource(null)}
                  className="rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                >
                  View Related Course
                </Link>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
