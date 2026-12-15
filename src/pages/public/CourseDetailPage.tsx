import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  LogIn,
  MessageCircle,
  PlayCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LessonVideoPlayer } from '../../components/portal/LessonVideoPlayer';
import { TRACK_LABELS } from '../../data/translations';
import { PRIMARY_TEACHER } from '../../data/demoData';
import { fetchCourseById, fetchLessonsForCourse } from '../../services/courseService';
import { FirestoreCourse, FirestoreLesson } from '../../types/eduverse';
import { EmptyState, PageMeta } from '../../components/ui';

function getCategoryLabel(category: string, language: 'bn' | 'en'): string {
  const key = category.toLowerCase();
  if (key === 'medical' || key === 'engineering' || key === 'university' || key === 'hsc') {
    return language === 'bn' ? TRACK_LABELS[key].bn : TRACK_LABELS[key].en;
  }
  return category;
}

export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const {
    user,
    authReady,
    language,
    courses,
    enrolledCourseIds,
    enrollmentsLoading,
    pendingRequestCourseIds,
    requestCourseEnrollment,
  } = useApp();
  const isBn = language === 'bn';

  const contextCourse = courses.find((c) => c.id === courseId) ?? null;
  const [course, setCourse] = useState<FirestoreCourse | null>(contextCourse);
  const [loadingCourse, setLoadingCourse] = useState(!contextCourse);

  const [lessons, setLessons] = useState<FirestoreLesson[]>([]);
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [submittingRequest, setSubmittingRequest] = useState(false);

  useEffect(() => {
    if (contextCourse) {
      setCourse(contextCourse);
      setLoadingCourse(false);
      return;
    }

    if (!courseId) {
      setCourse(null);
      setLoadingCourse(false);
      return;
    }

    let cancelled = false;
    setLoadingCourse(true);
    void fetchCourseById(courseId)
      .then((found) => {
        if (!cancelled) {
          setCourse(found);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingCourse(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [courseId, contextCourse]);

  const isStaff = user?.role === 'admin' || user?.role === 'teacher';
  const isEnrolled = Boolean(user) && Boolean(course?.id && enrolledCourseIds.includes(course.id));
  const isPendingRequest =
    Boolean(user) && Boolean(course?.id && pendingRequestCourseIds.includes(course.id));
  const hasAccess = isStaff || isEnrolled;

  const handleRequestEnroll = async () => {
    if (!course || submittingRequest || isPendingRequest || hasAccess) return;
    setSubmittingRequest(true);
    try {
      await requestCourseEnrollment(course);
    } finally {
      setSubmittingRequest(false);
    }
  };

  // Only fetch lessons from Firestore when the authenticated user is enrolled or admin/teacher.
  // Firestore rules also independently enforce this at the database layer.
  useEffect(() => {
    if (!authReady || enrollmentsLoading || !course || !hasAccess) {
      setLessons([]);
      setSelectedLessonId('');
      return;
    }

    let cancelled = false;
    setLoadingLessons(true);
    void fetchLessonsForCourse(course.id)
      .then((list) => {
        if (!cancelled) {
          setLessons(list);
          setSelectedLessonId((prev) => (list.some((l) => l.id === prev) ? prev : list[0]?.id ?? ''));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLessons([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingLessons(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, enrollmentsLoading, course, hasAccess]);

  if (loadingCourse || !authReady) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Loader2 className="w-5 h-5 animate-spin text-[#20B8C5]" />
        <span>{isBn ? 'কোর্সের তথ্য লোড হচ্ছে...' : 'Loading course details...'}</span>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <PageMeta
          title={isBn ? 'কোর্স পাওয়া যায়নি — Aspire Scholar' : 'Course Not Found — Aspire Scholar'}
          description={isBn ? 'অনুরোধকৃত কোর্সটি পাওয়া যায়নি।' : 'The requested course could not be found.'}
        />
        <EmptyState
          title={isBn ? 'কোর্সটি পাওয়া যায়নি' : 'Course not found'}
          description={
            isBn
              ? 'কোর্সটি এখনো প্রকাশিত হয়নি অথবা মুছে ফেলা হয়েছে।'
              : 'This course is not published or could not be located.'
          }
          actionLabel={isBn ? 'সকল কোর্সে ফিরে যান' : 'Back to Courses'}
          onAction={() => navigate('/courses')}
        />
      </div>
    );
  }

  const titleText = isBn && course.titleBn ? course.titleBn : course.title;
  const descText = isBn && course.descriptionBn ? course.descriptionBn : course.description;
  const categoryLabel = getCategoryLabel(course.category, language);
  const activeLesson = lessons.find((l) => l.id === selectedLessonId) ?? lessons[0] ?? null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <PageMeta title={`${titleText} — Aspire Scholar`} description={descText} />

      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{isBn ? 'সকল কোর্সে ফিরে যান' : 'Back to Courses'}</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-6 min-w-0">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                {categoryLabel}
                {course.batchCode ? ` · ${course.batchCode}` : ''}
              </p>
              {course.isDemoSample && (
                <span className="rounded-md border border-[#F97316]/40 bg-[#F97316]/10 px-2 py-0.5 text-[11px] font-semibold text-[#F97316]">
                  {isBn ? 'ডেমো ডেটা (Firestore)' : 'Demo Data (Firestore)'}
                </span>
              )}
            </div>
            <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              {titleText}
            </h1>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {isBn ? 'শিক্ষক:' : 'Instructor:'}{' '}
              {course.instructorName && !course.instructorName.endsWith('Sample Faculty')
                ? course.instructorName
                : isBn && PRIMARY_TEACHER.nameBn
                ? PRIMARY_TEACHER.nameBn
                : PRIMARY_TEACHER.name}
            </p>
          </div>

          {/* Course Description (visible to everyone) */}
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-5 sm:p-6 space-y-3">
            <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
              {isBn ? 'কোর্সের বিবরণ' : 'Course Description'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {descText || (isBn ? 'কোনো বিবরণ যুক্ত করা হয়নি।' : 'No description provided yet.')}
            </p>
          </div>

          {/* Access-controlled Lessons & Videos */}
          {hasAccess ? (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {isStaff ? <ShieldCheck className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                    <span>
                      {isStaff
                        ? isBn
                          ? 'স্টাফ পূর্ণ অ্যাক্সেস (Admin / Teacher)'
                          : 'Staff Full Access (Admin / Teacher)'
                        : isBn
                        ? 'এনরোলকৃত শিক্ষার্থী — লেসন আনলক করা আছে'
                        : 'Enrolled Student — Lessons Unlocked'}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    {lessons.length} {isBn ? 'টি লেসন' : 'lessons'}
                  </span>
                </div>

                {loadingLessons ? (
                  <div className="p-10 flex items-center justify-center gap-2 text-xs text-slate-500">
                    <Loader2 className="w-4 h-4 animate-spin text-[#20B8C5]" />
                    <span>{isBn ? 'লেসন লোড হচ্ছে...' : 'Loading lessons...'}</span>
                  </div>
                ) : activeLesson ? (
                  <>
                    <LessonVideoPlayer
                      title={isBn && activeLesson.titleBn ? activeLesson.titleBn : activeLesson.title}
                      videoUrl={activeLesson.videoUrl}
                      language={language}
                    />
                    <div className="p-5 border-t border-slate-200 dark:border-white/10">
                      <p className="text-xs font-mono text-[#20B8C5]">
                        {isBn ? `লেসন #${activeLesson.order}` : `Lesson #${activeLesson.order}`}
                      </p>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {isBn && activeLesson.titleBn ? activeLesson.titleBn : activeLesson.title}
                      </h3>
                      {activeLesson.description && (
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          {activeLesson.description}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    {isBn
                      ? 'এই কোর্সে এখনো কোনো ভিডিও লেসন যুক্ত করা হয়নি।'
                      : 'No lessons have been added to this course yet.'}
                  </div>
                )}
              </div>

              {lessons.length > 0 && (
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-5 space-y-3">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {isBn ? 'সকল ক্লাস লেসন' : 'Course Lessons'}
                  </h2>
                  <div className="space-y-2">
                    {lessons.map((les) => {
                      const active = les.id === activeLesson?.id;
                      const lesTitle = isBn && les.titleBn ? les.titleBn : les.title;
                      return (
                        <button
                          key={les.id}
                          type="button"
                          onClick={() => setSelectedLessonId(les.id)}
                          className={`w-full text-left flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-colors cursor-pointer ${
                            active
                              ? 'border-[#20B8C5] bg-[#20B8C5]/10 text-slate-900 dark:text-white'
                              : 'border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1324] text-slate-700 dark:text-slate-200 hover:border-[#20B8C5]/40'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PlayCircle className="w-4 h-4 text-[#20B8C5] shrink-0" />
                            <span className="text-xs sm:text-sm font-medium truncate">
                              <span className="font-mono text-[#20B8C5] mr-1.5">#{les.order}</span>
                              {lesTitle}
                            </span>
                          </div>
                          {les.durationMinutes ? (
                            <span className="text-[11px] font-mono text-slate-500 shrink-0">
                              {les.durationMinutes}m
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                <Lock className="w-5 h-5 text-[#F97316] shrink-0" />
                <h2 className="text-base font-semibold">
                  {isBn ? 'লেসন ও ভিডিওসমূহ সংরক্ষিত' : 'Lessons & Videos Are Protected'}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {user
                  ? isPendingRequest
                    ? isBn
                      ? 'এই কোর্সের জন্য আপনার এনরোলমেন্ট অনুরোধ পাঠানো হয়েছে এবং অ্যাডমিন অনুমোদনের অপেক্ষায় আছে। অনুমোদন সম্পন্ন হলে লেসন ও ভিডিও আনলক হবে।'
                      : 'Your enrollment request has been submitted and is pending admin approval. Lessons and videos will unlock once approved.'
                    : isBn
                    ? 'এই কোর্সের ক্লাস ভিডিও ও লেসন দেখতে হলে আপনার অ্যাকাউন্টে এনরোলমেন্ট সক্রিয় থাকতে হবে। অনুরোধ পাঠাতে "এনরোল করুন" বাটনে ক্লিক করুন।'
                    : 'Only enrolled students can view lessons and videos for this course. Click "Enroll" to submit an enrollment request for admin approval.'
                  : isBn
                  ? 'কোর্সের লেসন ও ভিডিও শুধুমাত্র এনরোলকৃত শিক্ষার্থীদের জন্য উন্মুক্ত। ভর্তি হতে বা ক্লাস দেখতে প্রথমে লগইন করুন।'
                  : 'Lessons and videos are only accessible to enrolled students. Please log in to enroll or open your courses.'}
              </p>
            </div>
          )}
        </div>

        {/* Right Sticky Pricing & Enrollment Action Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 min-w-0">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-5 sm:p-6 space-y-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isBn ? 'কোর্স ফি' : 'Course Fee'}
              </p>
              <p className="mt-1 text-3xl font-bold font-mono tabular-nums text-[#F97316]">
                {course.price === 0 ? (isBn ? 'ফ্রি' : 'Free') : `৳${course.price.toLocaleString()}`}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between gap-2">
                <span>{isBn ? 'ক্যাটাগরি' : 'Category'}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{categoryLabel}</span>
              </div>
              {course.batchCode && (
                <div className="flex justify-between gap-2">
                  <span>{isBn ? 'ব্যাচ কোড' : 'Batch Code'}</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">
                    {course.batchCode}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span>{isBn ? 'অ্যাক্সেস স্ট্যাটাস' : 'Access Status'}</span>
                <span
                  className={`font-semibold ${
                    hasAccess
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : isPendingRequest
                      ? 'text-[#F97316]'
                      : 'text-amber-500'
                  }`}
                >
                  {isStaff
                    ? isBn
                      ? 'স্টাফ অ্যাক্সেস'
                      : 'Staff Access'
                    : isEnrolled
                    ? isBn
                      ? 'এনরোল করা'
                      : 'Enrolled'
                    : isPendingRequest
                    ? isBn
                      ? 'অনুরোধ অপেক্ষমাণ (Pending)'
                      : 'Request Pending'
                    : isBn
                    ? 'এনরোল করা নয়'
                    : 'Not Enrolled'}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {hasAccess ? (
                <Link
                  to={isStaff ? '/teacher' : '/dashboard/my-courses'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-sm font-semibold transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>
                    {isStaff
                      ? isBn
                        ? 'টিচার/অ্যাডমিন ওয়ার্কস্পেস'
                        : 'Open Staff Workspace'
                      : isBn
                      ? 'আমার কোর্সে খুলুন'
                      : 'Open in My Courses'}
                  </span>
                </Link>
              ) : !user ? (
                <Link
                  to="/login"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white px-4 py-3 text-sm font-semibold transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{isBn ? 'ভর্তি হতে লগইন করুন' : 'Login to enroll'}</span>
                </Link>
              ) : isPendingRequest ? (
                <>
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#F97316]/40 bg-[#F97316]/10 text-[#F97316] px-4 py-3 text-sm font-semibold cursor-not-allowed"
                  >
                    <Clock className="w-4 h-4" />
                    <span>{isBn ? 'ভর্তির অনুরোধ অপেক্ষমাণ' : 'Enrollment Request Pending'}</span>
                  </button>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#20B8C5] pt-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{isBn ? 'সাহায্যের জন্য যোগাযোগ করুন' : 'Need help? Contact admission desk'}</span>
                  </Link>
                </>
              ) : (
                <button
                  type="button"
                  disabled={submittingRequest}
                  onClick={() => void handleRequestEnroll()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white px-4 py-3 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submittingRequest ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{isBn ? 'এনরোল করুন' : 'Enroll'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
