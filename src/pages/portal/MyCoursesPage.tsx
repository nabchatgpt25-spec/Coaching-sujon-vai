import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Bookmark, CheckCircle2, Loader2, MessageCircle, PlayCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LessonVideoPlayer } from '../../components/portal/LessonVideoPlayer';
import { EmptyState } from '../../components/ui/Primitives';
import { fetchLessonsForCourse } from '../../services/courseService';
import { FirestoreLesson } from '../../types/eduverse';

export function MyCoursesPage() {
  const navigate = useNavigate();
  const {
    authReady,
    user,
    language,
    courses,
    coursesLoading,
    enrolledCourseIds,
    enrollmentsLoading,
    completedLessonIds,
    toggleLessonComplete,
    bookmarkedLessonIds,
    toggleLessonBookmark,
    pushToast,
  } = useApp();

  const isBn = language === 'bn';

  const enrolledCourses = useMemo(
    () => courses.filter((c) => enrolledCourseIds.includes(c.id)),
    [courses, enrolledCourseIds]
  );

  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [lessons, setLessons] = useState<FirestoreLesson[]>([]);
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [noteInput, setNoteInput] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ timestamp: string; text: string }[]>([]);

  const activeCourse =
    enrolledCourses.find((c) => c.id === selectedCourseId) ?? enrolledCourses[0] ?? null;

  useEffect(() => {
    if (activeCourse && activeCourse.id !== selectedCourseId) {
      setSelectedCourseId(activeCourse.id);
    }
  }, [activeCourse, selectedCourseId]);

  useEffect(() => {
    if (!user || !activeCourse) {
      setLessons([]);
      setSelectedLessonId('');
      return;
    }

    let cancelled = false;
    setLoadingLessons(true);
    void fetchLessonsForCourse(activeCourse.id)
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
  }, [user, activeCourse]);

  if (authReady && !user) {
    return <Navigate to="/login" replace />;
  }

  if (!authReady || coursesLoading || enrollmentsLoading) {
    return (
      <div className="py-16 flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Loader2 className="w-5 h-5 animate-spin text-[#20B8C5]" />
        <span>{isBn ? 'আপনার কোর্সসমূহ লোড হচ্ছে...' : 'Loading your enrolled courses...'}</span>
      </div>
    );
  }

  if (enrolledCourses.length === 0) {
    return (
      <div className="space-y-4">
        <EmptyState
          title={isBn ? 'আপনি এখনো কোনো কোর্সে ভর্তি হননি' : 'No enrolled courses yet'}
          description={
            isBn
              ? 'কোর্স ক্যাটালগ থেকে পছন্দের কোর্স দেখুন এবং ভর্তির জন্য আমাদের সাথে যোগাযোগ করুন। অ্যাডমিন এনরোলমেন্ট সক্রিয় করলে এখানে সব ক্লাস দেখতে পাবেন।'
              : 'Browse our course catalog and contact our team to enroll. Once an admin or teacher enrolls you, your classes will appear here.'
          }
          actionLabel={isBn ? 'কোর্সসমূহ দেখুন' : 'Browse Courses'}
          onAction={() => navigate('/courses')}
        />
        <div className="flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/15 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
          >
            <MessageCircle className="w-4 h-4 text-[#F97316]" />
            <span>{isBn ? 'ভর্তি হতে যোগাযোগ করুন' : 'Contact to enroll'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const activeLesson = lessons.find((l) => l.id === selectedLessonId) ?? lessons[0] ?? null;
  const isBookmarked = activeLesson ? bookmarkedLessonIds.includes(activeLesson.id) : false;

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setSavedNotes((prev) => [
      {
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: noteInput.trim(),
      },
      ...prev,
    ]);
    setNoteInput('');
    pushToast(isBn ? 'নোট সংরক্ষণ হয়েছে' : 'Note saved locally', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {isBn ? 'আমার কোর্সসমূহ ও ক্লাস ভিডিও' : 'My Enrolled Courses'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {isBn
              ? `আপনি মোট ${enrolledCourses.length}টি কোর্সে এনরোলকৃত আছেন।`
              : `You have access to ${enrolledCourses.length} enrolled course(s).`}
          </p>
        </div>

        <select
          aria-label={isBn ? 'কোর্স নির্বাচন করুন' : 'Select enrolled course'}
          value={activeCourse?.id ?? ''}
          onChange={(e) => {
            setSelectedCourseId(e.target.value);
            setSelectedLessonId('');
          }}
          className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white max-w-full"
        >
          {enrolledCourses.map((c) => (
            <option key={c.id} value={c.id}>
              {isBn && c.titleBn ? c.titleBn : c.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Video Player & Notes */}
        <div className="lg:col-span-8 space-y-6 min-w-0">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] overflow-hidden">
            {loadingLessons ? (
              <div className="aspect-video flex items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-5 h-5 animate-spin text-[#20B8C5]" />
                <span>{isBn ? 'লেসন লোড হচ্ছে...' : 'Loading lessons...'}</span>
              </div>
            ) : activeLesson ? (
              <LessonVideoPlayer
                title={isBn && activeLesson.titleBn ? activeLesson.titleBn : activeLesson.title}
                videoUrl={activeLesson.videoUrl}
                language={language}
              />
            ) : (
              <div className="aspect-video bg-[#0B1120] flex flex-col items-center justify-center p-6 text-center text-white">
                <p className="text-sm font-semibold">
                  {activeCourse && (isBn && activeCourse.titleBn ? activeCourse.titleBn : activeCourse.title)}
                </p>
                <p className="mt-1.5 text-xs text-slate-400 max-w-md">
                  {isBn
                    ? 'এই কোর্সে এখনো কোনো ভিডিও লেসন যুক্ত করা হয়নি।'
                    : 'No lessons have been uploaded to this course yet.'}
                </p>
              </div>
            )}

            {activeLesson && (
              <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-[#20B8C5]">
                    {isBn ? `লেসন #${activeLesson.order}` : `Lesson #${activeLesson.order}`}
                  </p>
                  <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                    {isBn && activeLesson.titleBn ? activeLesson.titleBn : activeLesson.title}
                  </h2>
                  {activeLesson.description && (
                    <p className="text-xs text-slate-500 mt-0.5">{activeLesson.description}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleLessonBookmark(activeLesson.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      isBookmarked
                        ? 'border-[#176B9A] dark:border-[#20B8C5] bg-[#176B9A]/10 dark:bg-[#20B8C5]/10 text-[#176B9A] dark:text-[#20B8C5]'
                        : 'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                    <span>{isBookmarked ? (isBn ? 'বুকমার্ক করা' : 'Bookmarked') : isBn ? 'বুকমার্ক' : 'Bookmark'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      completedLessonIds.includes(activeLesson.id)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#176B9A] hover:bg-[#135982] text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {completedLessonIds.includes(activeLesson.id)
                        ? isBn
                          ? 'সম্পন্ন হয়েছে'
                          : 'Completed'
                        : isBn
                        ? 'সম্পন্ন হিসেবে চিহ্নিত করুন'
                        : 'Mark Complete'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Personal Notes */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              {isBn ? 'ব্যক্তিগত স্টাডি নোটস' : 'Personal Study Notes'}
            </h3>
            <form onSubmit={handleAddNote} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder={isBn ? 'ক্লাসের গুরুত্বপূর্ণ পয়েন্ট লিখে রাখুন...' : 'Write a key takeaway from this lesson...'}
                className="flex-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                {isBn ? 'সংরক্ষণ' : 'Save Note'}
              </button>
            </form>
            {savedNotes.length > 0 && (
              <div className="mt-4 space-y-2">
                {savedNotes.map((n, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-lg bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-xs sm:text-sm"
                  >
                    <span className="font-mono text-xs text-[#176B9A] dark:text-[#20B8C5] tabular-nums mt-0.5">
                      {n.timestamp}
                    </span>
                    <p className="text-slate-700 dark:text-slate-300">{n.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Lessons List */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-4 sm:p-5 space-y-4 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'কোর্সের লেসনসমূহ' : 'Course Lessons'}
            </h2>
            <span className="text-xs font-mono text-slate-500">
              {lessons.length} {isBn ? 'টি' : 'total'}
            </span>
          </div>

          {loadingLessons ? (
            <p className="text-xs text-slate-500">{isBn ? 'লোড হচ্ছে...' : 'Loading...'}</p>
          ) : lessons.length === 0 ? (
            <p className="text-xs text-slate-500">
              {isBn ? 'এখনো কোনো লেসন যোগ করা হয়নি।' : 'No lessons added yet.'}
            </p>
          ) : (
            <div className="space-y-2">
              {lessons.map((les) => {
                const isActive = les.id === activeLesson?.id;
                const isDone = completedLessonIds.includes(les.id);
                const lesTitle = isBn && les.titleBn ? les.titleBn : les.title;
                return (
                  <button
                    key={les.id}
                    type="button"
                    onClick={() => setSelectedLessonId(les.id)}
                    className={`w-full text-left flex items-start justify-between gap-2.5 rounded-lg px-3 py-2.5 text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#176B9A]/15 text-[#176B9A] dark:bg-[#20B8C5]/15 dark:text-[#20B8C5] font-medium'
                        : 'hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-start gap-2 min-w-0 leading-snug">
                      <PlayCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span className="break-words">
                        <span className="font-mono mr-1">#{les.order}</span>
                        {lesTitle}
                      </span>
                    </span>
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        isDone ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
