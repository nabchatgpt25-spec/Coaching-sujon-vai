import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TRACK_LABELS } from '../../data/translations';
import { AcademicTrack } from '../../types/eduverse';
import {
  Drawer,
  EmptyState,
  PageMeta,
  SearchInput,
  SegmentedTabs,
  SkeletonCard,
} from '../../components/ui';

type TrackFilter = 'all' | AcademicTrack;
type PriceRangeFilter = 'all' | 'free' | 'under-3500' | '3500-plus';
type SortOption = 'title-asc' | 'price-asc' | 'price-desc';
type ViewMode = 'grid' | 'list';

const PAGE_SIZE = 9;

function getTrackLabel(category: string, language: 'bn' | 'en'): string {
  const key = category.toLowerCase();
  if (key === 'medical' || key === 'engineering' || key === 'university' || key === 'hsc') {
    return language === 'bn' ? TRACK_LABELS[key].shortBn : TRACK_LABELS[key].shortEn;
  }
  return category;
}

export function CoursesPage() {
  const { language, courses, coursesLoading, enrolledCourseIds, user } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTrack = (searchParams.get('track') as TrackFilter) || 'all';

  const [trackFilter, setTrackFilter] = useState<TrackFilter>(urlTrack);
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('title-asc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const isStaff = user?.role === 'admin' || user?.role === 'teacher';

  useEffect(() => {
    const paramTrack = (searchParams.get('track') as TrackFilter) || 'all';
    if (paramTrack !== trackFilter) {
      setTrackFilter(paramTrack);
      setPage(1);
    }
  }, [searchParams, trackFilter]);

  const visibleCourses = useMemo(
    () => (isStaff ? courses : courses.filter((c) => c.isPublished)),
    [courses, isStaff]
  );

  const handleTrackChange = (next: TrackFilter) => {
    setTrackFilter(next);
    setPage(1);
    const nextParams = new URLSearchParams(searchParams);
    if (next === 'all') {
      nextParams.delete('track');
    } else {
      nextParams.set('track', next);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = visibleCourses.filter((course) => {
      if (trackFilter !== 'all' && course.category.toLowerCase() !== trackFilter) return false;

      if (priceFilter === 'free' && course.price !== 0) return false;
      if (priceFilter === 'under-3500' && (course.price === 0 || course.price >= 3500)) return false;
      if (priceFilter === '3500-plus' && course.price < 3500) return false;

      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        (course.titleBn?.toLowerCase().includes(q) ?? false) ||
        course.description.toLowerCase().includes(q) ||
        (course.descriptionBn?.toLowerCase().includes(q) ?? false) ||
        course.category.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return a.title.localeCompare(b.title);
    });
  }, [visibleCourses, trackFilter, priceFilter, sortBy, query]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters =
    trackFilter !== 'all' || priceFilter !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setTrackFilter('all');
    setPriceFilter('all');
    setSortBy('title-asc');
    setQuery('');
    setPage(1);
    setSearchParams({}, { replace: true });
  };

  const renderFilterControls = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          {isBn ? 'ফি সীমা' : 'Price Range'}
        </label>
        <select
          aria-label={isBn ? 'ফি অনুযায়ী ফিল্টার' : 'Filter by price range'}
          value={priceFilter}
          onChange={(e) => {
            setPriceFilter(e.target.value as PriceRangeFilter);
            setPage(1);
          }}
          className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
        >
          <option value="all">{isBn ? 'সকল ফি' : 'All Prices'}</option>
          <option value="free">{isBn ? 'ফ্রি (৳০)' : 'Free (৳0)'}</option>
          <option value="under-3500">{isBn ? '৳৩,৫০০-এর নিচে' : 'Under ৳3,500'}</option>
          <option value="3500-plus">{isBn ? '৳৩,৫০০ বা বেশি' : '৳3,500 and above'}</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>{isBn ? 'সব ফিল্টার মুছুন' : 'Clear all filters'}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <PageMeta
        title={
          isBn
            ? 'সকল কোর্স — Aspire Scholar | মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় ও এইচএসসি'
            : 'Courses — Aspire Scholar | Medical, Engineering, University & HSC'
        }
        description={
          isBn
            ? 'Aspire Scholar-এর সকল প্রকাশিত কোর্স, ফি ও বিস্তারিত সিলেবাস দেখুন।'
            : 'Browse published Aspire Scholar courses across Medical, Engineering, University, and HSC tracks.'
        }
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
            <span className="text-[#F5B52E]">Aspire Scholar</span>{' '}
            {isBn ? 'কোর্স ক্যাটালগ' : 'Course Catalog'}
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            {isBn ? 'সকল একাডেমিক কোর্স ও ব্যাচ' : 'Academic Courses & Batches'}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {isBn
              ? 'মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় ভর্তি ও এইচএসসি বিজ্ঞান প্রোগ্রামসমূহ। ভর্তির পর সকল ভিডিও লেসন আনলক হয়।'
              : 'Medical, Engineering, University Admission, and HSC Science programs. Lessons unlock upon enrollment.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isBn ? 'ফিল্টার' : 'Filters'}</span>
          </button>

          <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#176B9A] text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#176B9A] text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs + Search + Sort */}
      <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <div className="overflow-x-auto pb-1">
          <SegmentedTabs<TrackFilter>
            ariaLabel={isBn ? 'ট্র্যাক অনুযায়ী ফিল্টার' : 'Filter courses by category'}
            value={trackFilter}
            onChange={handleTrackChange}
            options={[
              { value: 'all', label: isBn ? 'সকল কোর্স' : 'All Courses' },
              { value: 'medical', label: isBn ? TRACK_LABELS.medical.shortBn : 'Medical' },
              { value: 'engineering', label: isBn ? TRACK_LABELS.engineering.shortBn : 'Engineering' },
              { value: 'university', label: isBn ? TRACK_LABELS.university.shortBn : 'University' },
              { value: 'hsc', label: isBn ? TRACK_LABELS.hsc.shortBn : 'HSC' },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={isBn ? 'কোর্স খুঁজুন...' : 'Search courses...'}
            className="flex-1 min-w-0 sm:w-64 sm:flex-initial"
          />

          <select
            aria-label={isBn ? 'সাজান' : 'Sort courses'}
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as SortOption);
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
          >
            <option value="title-asc">{isBn ? 'নাম (A-Z)' : 'Title (A-Z)'}</option>
            <option value="price-asc">{isBn ? 'ফি: কম থেকে বেশি' : 'Price: Low to High'}</option>
            <option value="price-desc">{isBn ? 'ফি: বেশি থেকে কম' : 'Price: High to Low'}</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'ফিল্টার করুন' : 'Filter Programs'}
            </h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {filteredCourses.length}
            </span>
          </div>
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs text-slate-500 dark:text-slate-400">
            <p className="tabular-nums">
              {isBn
                ? `${filteredCourses.length}টি কোর্সের মধ্যে ${paginatedCourses.length}টি দেখানো হচ্ছে`
                : `Showing ${paginatedCourses.length} of ${filteredCourses.length} courses`}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
              >
                {isBn ? 'ফিল্টার মুছুন' : 'Clear filters'}
              </button>
            )}
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : visibleCourses.length === 0 ? (
            <EmptyState
              title={isBn ? 'এখনো কোনো প্রকাশিত কোর্স নেই' : 'No published courses available yet'}
              description={
                isBn
                  ? 'অ্যাডমিন বা শিক্ষক ড্যাশবোর্ড থেকে নতুন কোর্স প্রকাশ করলে এখানে দেখা যাবে।'
                  : 'Courses will appear here once an administrator or teacher publishes them.'
              }
              actionLabel={isBn ? 'যোগাযোগ করুন' : 'Contact Us'}
              onAction={() => {
                navigate('/contact');
              }}
            />
          ) : filteredCourses.length === 0 ? (
            <EmptyState
              title={isBn ? 'কোনো কোর্স পাওয়া যায়নি' : 'No courses match your filters'}
              description={
                isBn
                  ? 'অন্য ক্যাটাগরি বা ফি সীমা নির্বাচন করে আবার চেষ্টা করুন।'
                  : 'Try adjusting your category, price range, or search keywords.'
              }
              actionLabel={isBn ? 'সব ফিল্টার রিসেট করুন' : 'Reset All Filters'}
              onAction={resetFilters}
            />
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedCourses.map((course) => {
                const isEnrolled = Boolean(user) && enrolledCourseIds.includes(course.id);
                const titleText = isBn && course.titleBn ? course.titleBn : course.title;
                const descText = isBn && course.descriptionBn ? course.descriptionBn : course.description;
                const categoryLabel = getTrackLabel(course.category, language);

                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#20B8C5]/50"
                  >
                    <div>
                      <div className="p-5 bg-gradient-to-br from-[#0F2744] to-[#176B9A] text-white">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-md bg-white/15 px-2.5 py-0.5">{categoryLabel}</span>
                            {course.isDemoSample && (
                              <span className="rounded-md bg-[#F97316]/25 text-[#FED7AA] px-2 py-0.5">
                                {isBn ? 'ডেমো (Firestore)' : 'Demo (Firestore)'}
                              </span>
                            )}
                          </div>
                          {isEnrolled ? (
                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 text-emerald-200 px-2 py-0.5">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{isBn ? 'এনরোল করা' : 'Enrolled'}</span>
                            </span>
                          ) : !course.isPublished ? (
                            <span className="rounded-md bg-amber-500/20 text-amber-200 px-2 py-0.5">
                              {isBn ? 'ড্রাফট' : 'Draft'}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-3 text-base sm:text-lg font-bold leading-snug line-clamp-2">
                          {titleText}
                        </h3>
                      </div>

                      <div className="p-5 space-y-3">
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                          {descText || (isBn ? 'বিস্তারিত কোর্স বিবরণ দেখতে প্রবেশ করুন।' : 'Open course details to learn more.')}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                      <div className="font-mono tabular-nums">
                        <span className="text-lg font-bold text-[#F97316]">
                          {course.price === 0
                            ? isBn
                              ? 'ফ্রি'
                              : 'Free'
                            : `৳${course.price.toLocaleString()}`}
                        </span>
                      </div>

                      <Link
                        to={`/courses/${course.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>{isEnrolled ? (isBn ? 'ক্লাস দেখুন' : 'Open Class') : isBn ? 'বিস্তারিত' : 'View Course'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedCourses.map((course) => {
                const isEnrolled = Boolean(user) && enrolledCourseIds.includes(course.id);
                const titleText = isBn && course.titleBn ? course.titleBn : course.title;
                const descText = isBn && course.descriptionBn ? course.descriptionBn : course.description;
                const categoryLabel = getTrackLabel(course.category, language);

                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between"
                  >
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      <div className="w-11 h-11 rounded-xl bg-[#176B9A]/15 text-[#176B9A] dark:text-[#20B8C5] flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                            {categoryLabel}
                          </span>
                          {course.isDemoSample && (
                            <span className="rounded bg-[#F97316]/15 text-[#F97316] px-2 py-0.5 text-[11px] font-semibold">
                              {isBn ? 'ডেমো (Firestore)' : 'Demo (Firestore)'}
                            </span>
                          )}
                          {isEnrolled && (
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isBn ? 'এনরোল করা' : 'Enrolled'}</span>
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                          {titleText}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                          {descText}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-white/10">
                      <span className="text-lg font-bold font-mono tabular-nums text-[#F97316]">
                        {course.price === 0
                          ? isBn
                            ? 'ফ্রি'
                            : 'Free'
                          : `৳${course.price.toLocaleString()}`}
                      </span>
                      <Link
                        to={`/courses/${course.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>{isEnrolled ? (isBn ? 'ক্লাস দেখুন' : 'Open Class') : isBn ? 'বিস্তারিত' : 'View Course'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {isBn ? `পৃষ্ঠা ${currentPage} / ${totalPages}` : `Page ${currentPage} of ${totalPages}`}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isBn ? 'পূর্ববর্তী' : 'Previous'}
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isBn ? 'পরবর্তী' : 'Next'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Drawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title={isBn ? 'কোর্স ফিল্টার' : 'Filter Courses'}
        side="right"
      >
        {renderFilterControls()}
      </Drawer>
    </div>
  );
}
