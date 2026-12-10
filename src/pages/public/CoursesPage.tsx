import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, LayoutGrid, List, SlidersHorizontal, Star, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COURSES, INSTRUCTORS } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { AcademicTrack } from '../../types/eduverse';
import {
  CourseCard,
  Drawer,
  EmptyState,
  PageMeta,
  SearchInput,
  SegmentedTabs,
  SkeletonCard,
} from '../../components/ui';

type TrackFilter = 'all' | AcademicTrack;
type CourseTypeFilter = 'all' | 'free' | 'premium' | 'featured' | 'recorded' | 'model-test';
type PriceRangeFilter = 'all' | 'free' | 'under-2500' | '2500-plus';
type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';
type ViewMode = 'grid' | 'list';

const SUBJECT_OPTIONS = [
  'All Subjects',
  'Biology',
  'Chemistry',
  'Physics',
  'Higher Math',
  'Mathematics',
  'English',
  'General Knowledge',
];

const PAGE_SIZE = 6;

export function CoursesPage() {
  const { language, enrolledCourseIds } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTrack = (searchParams.get('track') as TrackFilter) || 'all';

  const [trackFilter, setTrackFilter] = useState<TrackFilter>(urlTrack);
  const [subjectFilter, setSubjectFilter] = useState<string>('All Subjects');
  const [typeFilter, setTypeFilter] = useState<CourseTypeFilter>('all');
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [teacherFilter, setTeacherFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sync URL ?track= changes (e.g., clicking navbar Medical/Engineering/University links)
  useEffect(() => {
    const paramTrack = (searchParams.get('track') as TrackFilter) || 'all';
    if (paramTrack !== trackFilter) {
      setTrackFilter(paramTrack);
      setPage(1);
    }
  }, [searchParams, trackFilter]);

  const triggerBriefTransition = () => {
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 160);
  };

  const handleTrackChange = (next: TrackFilter) => {
    setTrackFilter(next);
    setPage(1);
    triggerBriefTransition();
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

    const list = COURSES.filter((course) => {
      if (trackFilter !== 'all' && course.track !== trackFilter) return false;
      if (subjectFilter !== 'All Subjects' && !course.subjectTags.includes(subjectFilter)) return false;

      if (typeFilter === 'free' && !course.isFree) return false;
      if (typeFilter === 'premium' && course.isFree) return false;
      if (typeFilter === 'featured' && !course.featured) return false;
      if (typeFilter === 'recorded' && !course.deliveryType.includes('Recorded')) return false;
      if (typeFilter === 'model-test' && course.deliveryType !== 'Model Test Pack') return false;

      if (priceFilter === 'free' && course.priceBdt !== 0) return false;
      if (priceFilter === 'under-2500' && (course.priceBdt === 0 || course.priceBdt >= 2500)) return false;
      if (priceFilter === '2500-plus' && course.priceBdt < 2500) return false;

      if (teacherFilter !== 'all' && course.instructorId !== teacherFilter) return false;

      if (!q) return true;
      const instructor = INSTRUCTORS.find((i) => i.id === course.instructorId);
      return (
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.subjectTags.some((s) => s.toLowerCase().includes(q)) ||
        (instructor?.name.toLowerCase().includes(q) ?? false)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      if (sortBy === 'price-asc') return a.priceBdt - b.priceBdt;
      if (sortBy === 'price-desc') return b.priceBdt - a.priceBdt;
      return b.enrolledCount - a.enrolledCount;
    });
  }, [trackFilter, subjectFilter, typeFilter, priceFilter, teacherFilter, sortBy, query]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters =
    trackFilter !== 'all' ||
    subjectFilter !== 'All Subjects' ||
    typeFilter !== 'all' ||
    priceFilter !== 'all' ||
    teacherFilter !== 'all' ||
    query.trim() !== '';

  const resetFilters = () => {
    setTrackFilter('all');
    setSubjectFilter('All Subjects');
    setTypeFilter('all');
    setPriceFilter('all');
    setTeacherFilter('all');
    setSortBy('popular');
    setQuery('');
    setPage(1);
    setSearchParams({}, { replace: true });
    triggerBriefTransition();
  };

  const renderFilterControls = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Subject
        </label>
        <select
          aria-label="Filter by subject"
          value={subjectFilter}
          onChange={(e) => {
            setSubjectFilter(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
        >
          {SUBJECT_OPTIONS.map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Course Type
        </label>
        <select
          aria-label="Filter by course type"
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value as CourseTypeFilter);
            setPage(1);
          }}
          className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
        >
          <option value="all">All Types</option>
          <option value="free">Free Starter</option>
          <option value="premium">Premium Paid</option>
          <option value="featured">Featured Batches</option>
          <option value="recorded">Recorded Lessons</option>
          <option value="model-test">Model Test Pack</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Price Range
        </label>
        <select
          aria-label="Filter by price range"
          value={priceFilter}
          onChange={(e) => {
            setPriceFilter(e.target.value as PriceRangeFilter);
            setPage(1);
          }}
          className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
        >
          <option value="all">All Prices</option>
          <option value="free">Free (৳0)</option>
          <option value="under-2500">Under ৳2,500</option>
          <option value="2500-plus">৳2,500 and above</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Teacher
        </label>
        <select
          aria-label="Filter by teacher"
          value={teacherFilter}
          onChange={(e) => {
            setTeacherFilter(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
        >
          <option value="all">All Instructors</option>
          {INSTRUCTORS.map((ins) => (
            <option key={ins.id} value={ins.id}>
              {ins.name} ({ins.subjectEn})
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>Clear all filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title="Course Marketplace — EDUVERSE | Medical, Engineering, University & HSC"
        description="Browse EDUVERSE admission preparation courses, model test packs, and free starter modules across Medical, Engineering, University, and HSC tracks."
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
            EDUVERSE Course Marketplace · Demo Catalog
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Academic Course Marketplace
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Structured recorded & live batches, grand model test packages, HSC mastery programs, and free starter packs.
          </p>
        </div>

        {/* Grid / List View + Mobile Filters Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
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

      {/* Primary Track Tabs + Search + Sort Bar */}
      <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <SegmentedTabs<TrackFilter>
          ariaLabel="Filter courses by academic track"
          value={trackFilter}
          onChange={handleTrackChange}
          options={[
            { value: 'all', label: 'All Tracks' },
            { value: 'medical', label: language === 'bn' ? TRACK_LABELS.medical.shortBn : 'Medical' },
            { value: 'engineering', label: language === 'bn' ? TRACK_LABELS.engineering.shortBn : 'Engineering' },
            { value: 'university', label: language === 'bn' ? TRACK_LABELS.university.shortBn : 'University' },
            { value: 'hsc', label: language === 'bn' ? TRACK_LABELS.hsc.shortBn : 'HSC' },
          ]}
        />

        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search courses, subjects, or teachers..."
            className="flex-1 sm:w-72 sm:flex-initial"
          />

          <select
            aria-label="Sort courses"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as SortOption);
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
          >
            <option value="popular">Popularity</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Desktop Filter Strip + Main Results Area */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Filter Programs</h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {filteredCourses.length} found
            </span>
          </div>
          {renderFilterControls()}
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs text-slate-500 dark:text-slate-400">
            <p className="tabular-nums">
              Showing {paginatedCourses.length} of {filteredCourses.length} programs
              {trackFilter !== 'all' ? ` · ${TRACK_LABELS[trackFilter].en}` : ''}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {isRefreshing ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : filteredCourses.length === 0 ? (
            <EmptyState
              title="No courses match your selected filters"
              description="Try adjusting your subject, price range, course type, or search keywords."
              actionLabel="Reset All Filters"
              onAction={resetFilters}
            />
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedCourses.map((course) => {
                const instructor = INSTRUCTORS.find((i) => i.id === course.instructorId);
                const isEnrolled = enrolledCourseIds.includes(course.id);

                return (
                  <CourseCard
                    key={course.id}
                    variant={isEnrolled ? 'enrolled' : 'marketplace'}
                    progressPercent={isEnrolled ? 68 : 0}
                    course={course}
                    instructor={instructor}
                    actionTo={`/courses/${course.id}`}
                    actionLabel={
                      isEnrolled ? 'View Enrolled' : course.isFree ? 'Access Free' : 'View Course'
                    }
                  />
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedCourses.map((course) => {
                const instructor = INSTRUCTORS.find((i) => i.id === course.instructorId);
                const isEnrolled = enrolledCourseIds.includes(course.id);
                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-stretch sm:items-center"
                  >
                    <div className="w-full sm:w-52 aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 dark:bg-[#101827] shrink-0">
                      {course.thumbnailUrl && (
                        <img
                          src={course.thumbnailUrl}
                          alt={course.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {TRACK_LABELS[course.track].en} · {course.deliveryType} · {course.level}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                        {course.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>{instructor?.name}</span>
                        <span>{course.totalLessons} lessons</span>
                        <span>{course.totalExams} exams</span>
                        <span className="inline-flex items-center gap-1 text-amber-500 font-mono">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {course.rating}
                        </span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-white/10">
                      <div className="font-mono tabular-nums text-right">
                        <span className="text-xl font-bold text-slate-900 dark:text-white">
                          {course.isFree ? 'Free' : `৳${course.priceBdt.toLocaleString()}`}
                        </span>
                      </div>
                      <Link
                        to={`/courses/${course.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>{isEnrolled ? 'View Enrolled' : 'View Course'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Client-Side Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pNum = i + 1;
                  return (
                    <button
                      key={pNum}
                      type="button"
                      onClick={() => setPage(pNum)}
                      className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                        pNum === currentPage
                          ? 'bg-[#176B9A] text-white'
                          : 'border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Courses"
        side="right"
      >
        {renderFilterControls()}
      </Drawer>
    </div>
  );
}
