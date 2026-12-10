import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, CheckCircle2, ClipboardCheck, FileText, Pause, Play, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COURSES } from '../../data/demoData';
import { EmptyState } from '../../components/ui/Primitives';
import { Lesson } from '../../types/eduverse';

export function MyCoursesPage() {
  const navigate = useNavigate();
  const {
    language,
    enrolledCourseIds,
    completedLessonIds,
    toggleLessonComplete,
    bookmarkedLessonIds,
    toggleLessonBookmark,
    pushToast,
  } = useApp();
  const enrolledCourses = COURSES.filter((c) => enrolledCourseIds.includes(c.id));

  const [selectedCourseId, setSelectedCourseId] = useState(enrolledCourses[0]?.id ?? '');
  const activeCourse = enrolledCourses.find((c) => c.id === selectedCourseId) ?? enrolledCourses[0];

  const allLessons: Lesson[] =
    activeCourse?.subjects.flatMap((s) => s.chapters.flatMap((ch) => ch.modules.flatMap((m) => m.lessons))) ?? [];
  const [selectedLessonId, setSelectedLessonId] = useState(allLessons[0]?.id ?? '');
  const activeLesson = allLessons.find((l) => l.id === selectedLessonId) ?? allLessons[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<'1x' | '1.25x' | '1.5x' | '2x'>('1.25x');
  const [noteInput, setNoteInput] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ timestamp: string; text: string }[]>([
    { timestamp: '14:22', text: 'Parallel axis theorem: I = I_cm + Md² only shifts parallel to centroid axis.' },
  ]);

  if (enrolledCourses.length === 0) {
    return (
      <EmptyState
        title="No enrolled courses yet"
        description="Explore our admission catalog to unlock a course in your demo workspace."
        actionLabel="Browse Courses"
        onAction={() => navigate('/courses')}
      />
    );
  }

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setSavedNotes((prev) => [{ timestamp: '19:04', text: noteInput.trim() }, ...prev]);
    setNoteInput('');
    pushToast('Timestamped note saved locally', 'success');
  };

  const isBookmarked = activeLesson ? bookmarkedLessonIds.includes(activeLesson.id) : false;

  return (
    <div className="space-y-6">
      {/* Course Switcher Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Courses & Video Player</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Structured Course → Subject → Chapter → Module → Lesson workspace
          </p>
        </div>

        <select
          aria-label="Select enrolled course"
          value={activeCourse?.id}
          onChange={(e) => {
            setSelectedCourseId(e.target.value);
            const nextCourse = enrolledCourses.find((c) => c.id === e.target.value);
            const firstLesson = nextCourse?.subjects[0]?.chapters[0]?.modules[0]?.lessons[0];
            setSelectedLessonId(firstLesson ? firstLesson.id : '');
            setIsPlaying(false);
          }}
          className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3.5 py-2 text-sm text-slate-900 dark:text-white"
        >
          {enrolledCourses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Video Player Preview & Notes */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] overflow-hidden">
            {/* Simulated Secure Stream Stage */}
            <div className="aspect-video bg-gradient-to-br from-[#0B1120] via-[#101827] to-[#162032] relative flex flex-col justify-between p-6 text-white">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Signed Stream Preview (Cloudflare Stream / Mux Ready)</span>
                <span className="font-mono tabular-nums">{playbackSpeed}</span>
              </div>

              <div className="text-center max-w-lg mx-auto my-auto">
                {activeLesson ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((v) => !v)}
                      className="w-16 h-16 rounded-full bg-[#20B8C5] hover:bg-[#1aa3af] text-[#0B1120] inline-flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                      aria-label={isPlaying ? 'Pause lesson preview' : 'Play lesson preview'}
                    >
                      {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-0.5" />}
                    </button>
                    <p className="mt-4 text-base font-semibold">
                      {language === 'bn' ? activeLesson.titleBn : activeLesson.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {isPlaying
                        ? 'Playing demo lecture stream · Resume position tracked'
                        : 'Click Play to preview interactive video controls'}
                    </p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded-full bg-[#20B8C5]/20 text-[#20B8C5] inline-flex items-center justify-center mx-auto">
                      <ClipboardCheck className="w-7 h-7" />
                    </div>
                    <p className="text-base font-semibold">{activeCourse?.title}</p>
                    <p className="text-xs text-slate-300">
                      This program centers on timed model tests and assessment drills. Open the Exam Center to start practicing.
                    </p>
                    <Link
                      to="/dashboard/exams"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#20B8C5] text-[#0B1120] px-4 py-2 text-xs font-semibold"
                    >
                      Open Examination Center
                    </Link>
                  </div>
                )}
              </div>

              {/* Player Controls Strip */}
              <div className="space-y-2">
                <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div className="h-full w-2/5 bg-[#20B8C5] rounded-full" />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 font-mono tabular-nums">
                  <div className="flex items-center gap-3">
                    <span>19:00 / {activeLesson?.durationMinutes ?? 45}:00</span>
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(['1x', '1.25x', '1.5x', '2x'] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`px-2 py-0.5 rounded text-[11px] cursor-pointer ${
                          playbackSpeed === spd ? 'bg-[#20B8C5] text-[#0B1120] font-semibold' : 'bg-white/10'
                        }`}
                      >
                        {spd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson Actions Bar */}
            {activeLesson && (
              <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {language === 'bn' ? activeLesson.titleBn : activeLesson.title}
                  </h2>
                  <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                    {activeLesson.durationMinutes} min · {activeLesson.mcqCount} practice MCQs
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => pushToast('Demo PDF lecture sheet opened', 'info')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>PDF Notes</span>
                  </button>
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
                    <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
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
                      {completedLessonIds.includes(activeLesson.id) ? 'Completed' : 'Mark Complete'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Timestamped Personal Notes */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Timestamped Personal Notes
            </h3>
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Write a note at current playback timestamp (19:04)..."
                className="flex-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                Save Note
              </button>
            </form>
            <div className="mt-4 space-y-2">
              {savedNotes.map((n, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-lg bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2.5 text-sm"
                >
                  <span className="font-mono text-xs text-[#176B9A] dark:text-[#20B8C5] tabular-nums mt-0.5">
                    {n.timestamp}
                  </span>
                  <p className="text-slate-700 dark:text-slate-300">{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Course Curriculum Tree */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Course Curriculum</h2>
            <Link to="/dashboard/exams" className="text-xs text-[#176B9A] dark:text-[#20B8C5] hover:underline">
              Chapter Tests
            </Link>
          </div>

          {activeCourse && activeCourse.subjects.length > 0 ? (
            activeCourse.subjects.map((sub) => (
              <div key={sub.id} className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'bn' ? sub.nameBn : sub.nameEn}
                </p>
                {sub.chapters.map((ch) => (
                  <div key={ch.id} className="space-y-1.5">
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? ch.titleBn : ch.title}
                    </p>
                    {ch.modules.map((mod) =>
                      mod.lessons.map((les) => {
                        const isActive = les.id === activeLesson?.id;
                        const isDone = completedLessonIds.includes(les.id);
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
                            <span className="leading-snug">{language === 'bn' ? les.titleBn : les.title}</span>
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isDone ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                              }`}
                            />
                          </button>
                        );
                      })
                    )}
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div className="space-y-3 rounded-xl border border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] p-4">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                {activeCourse?.deliveryType === 'Model Test Pack' ? 'Assessment Series Overview' : 'Program Highlights'}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {activeCourse?.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#20B8C5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/dashboard/exams"
                className="inline-flex items-center justify-center w-full rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white py-2 text-xs font-semibold"
              >
                Go to Timed Exams
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
