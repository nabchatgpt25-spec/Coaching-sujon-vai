import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FileText,
  GraduationCap,
  Lock,
  PlayCircle,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COURSES, INSTRUCTORS } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { Lesson } from '../../types/eduverse';
import { EmptyState, MediaFrame, Modal, PageMeta } from '../../components/ui';

export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { language, enrolledCourseIds, enrollInCourse } = useApp();
  const [openChapterId, setOpenChapterId] = useState<string | null>(null);
  const [previewLesson, setPreviewLesson] = useState<Lesson | null>(null);

  const course = COURSES.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <PageMeta
          title="Course Not Found — EDUVERSE"
          description="The requested EDUVERSE academic program could not be located."
        />
        <EmptyState
          title="Course not found"
          description="The requested academic program could not be found in the current catalog."
          actionLabel="Back to Courses"
          onAction={() => navigate('/courses')}
        />
      </div>
    );
  }

  const instructor = INSTRUCTORS.find((i) => i.id === course.instructorId);
  const trackInfo = TRACK_LABELS[course.track];
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const hasDiscount = !course.isFree && course.originalPriceBdt > course.priceBdt;
  const discountPercent = hasDiscount
    ? Math.round(((course.originalPriceBdt - course.priceBdt) / course.originalPriceBdt) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <PageMeta
        title={`${course.title} — EDUVERSE`}
        description={course.subtitle}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title,
          description: course.subtitle,
          provider: {
            '@type': 'Organization',
            name: 'EDUVERSE',
          },
        }}
      />

      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Course Marketplace</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-8">
          {/* A. Course Hero Summary */}
          <div>
            <p className="text-xs font-medium text-[#176B9A] dark:text-[#20B8C5] tabular-nums">
              {language === 'bn' ? trackInfo.bn : trackInfo.en} · {course.deliveryType} · {course.level} · Batch {course.batchCode}
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance font-display">
              {course.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {course.subtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {instructor && (
                <span>
                  Lead Instructor:{' '}
                  <Link
                    to={`/teachers/${instructor.id}`}
                    className="font-semibold text-slate-900 dark:text-white hover:text-[#176B9A] dark:hover:text-[#20B8C5]"
                  >
                    {instructor.name}
                  </Link>
                </span>
              )}
              <span>·</span>
              <span>{course.totalLessons} lessons</span>
              <span>·</span>
              <span>{course.totalExams} exams</span>
              <span>·</span>
              <span>Subjects: {course.subjectTags.join(', ')}</span>
            </div>
          </div>

          {/* B. Course Overview */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                What Students Will Learn
              </h2>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.whatYouWillLearn.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Who Should Enroll
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {course.whoShouldEnroll.map((target) => (
                    <li key={target} className="flex items-start gap-2">
                      <span className="text-[#176B9A] dark:text-[#20B8C5] font-bold">·</span>
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Required Preparation Level
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {course.requiredLevel}
                </p>
                <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-white">
                  Course Highlights
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {course.highlights.map((h) => (
                    <li key={h}>· {h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* C. Curriculum Structure: Subject -> Chapter -> Module -> Lesson */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Curriculum Structure
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Organized by Subject → Chapter → Module → Lesson. Click Free Preview lessons to inspect outline.
                </p>
              </div>
            </div>

            {course.subjects.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 text-sm text-slate-600 dark:text-slate-400">
                Full subject-wise syllabus and test schedule ({course.totalLessons} lessons · {course.totalExams} exams) are organized inside the Student Portal upon demo workspace activation.
              </div>
            ) : (
              <div className="space-y-4">
                {course.subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] overflow-hidden"
                  >
                    <div className="px-5 py-4 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {language === 'bn' ? subject.nameBn : subject.nameEn}
                        </p>
                        <p className="text-xs text-slate-500">
                          {language === 'bn' ? subject.nameEn : subject.nameBn} · {subject.chapters.length} chapters previewed
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-white/10">
                      {subject.chapters.map((chapter) => {
                        const isOpen =
                          openChapterId === chapter.id ||
                          (openChapterId === null && chapter.id === subject.chapters[0]?.id);
                        return (
                          <div key={chapter.id}>
                            <button
                              type="button"
                              onClick={() => setOpenChapterId(isOpen ? '' : chapter.id)}
                              className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-white/[0.02] cursor-pointer"
                            >
                              <p className="text-sm font-medium text-slate-900 dark:text-white">
                                {language === 'bn' ? chapter.titleBn : chapter.title}
                              </p>
                              <ChevronDown
                                className={`w-4 h-4 text-slate-400 transition-transform ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {isOpen && (
                              <div className="px-5 pb-4 space-y-3">
                                {chapter.modules.map((mod) => (
                                  <div key={mod.id} className="pt-1">
                                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                                      {mod.title}
                                    </p>
                                    <div className="space-y-2">
                                      {mod.lessons.map((lesson) => {
                                        const canPreview = lesson.isFreePreview || isEnrolled;
                                        return (
                                          <div
                                            key={lesson.id}
                                            className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#101827] px-3.5 py-2.5"
                                          >
                                            <div className="flex items-center gap-2.5 min-w-0">
                                              {canPreview ? (
                                                <PlayCircle className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0" />
                                              ) : (
                                                <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                                              )}
                                              <div className="min-w-0">
                                                <p className="text-sm text-slate-800 dark:text-slate-200 truncate">
                                                  {language === 'bn' ? lesson.titleBn : lesson.title}
                                                </p>
                                                <p className="text-xs text-slate-500 tabular-nums">
                                                  {lesson.durationMinutes} min · {lesson.mcqCount} MCQs
                                                  {lesson.hasPdfNotes ? ' · PDF Notes' : ''}
                                                </p>
                                              </div>
                                            </div>
                                            {canPreview ? (
                                              <button
                                                type="button"
                                                onClick={() => setPreviewLesson(lesson)}
                                                className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline shrink-0 cursor-pointer"
                                              >
                                                {lesson.isFreePreview ? 'Free Preview' : 'Open Lesson'}
                                              </button>
                                            ) : (
                                              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                                                Batch Locked
                                              </span>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* D. Teacher Profile */}
          {instructor && (
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Lead Instructor
                </h2>
                <Link
                  to={`/teachers/${instructor.id}`}
                  className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline inline-flex items-center gap-1"
                >
                  <span>Full instructor profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                {instructor.avatarUrl ? (
                  <img
                    src={instructor.avatarUrl}
                    alt={instructor.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-[#176B9A]/15 text-[#176B9A] dark:text-[#20B8C5] flex items-center justify-center font-semibold shrink-0">
                    {instructor.initials}
                  </div>
                )}
                <div>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">{instructor.name}</p>
                  <p className="text-xs text-[#176B9A] dark:text-[#20B8C5]">
                    {instructor.roleTitle} · {instructor.institution}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {instructor.bio}
                  </p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Focus Areas: {instructor.teachingFocus.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* F. Demo Student Reviews */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Student Feedback (Sample Demo Data)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Illustrative sample reviews representing learner experience structure.
                </p>
              </div>
            </div>
            {course.reviews.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Sample learner feedback for this batch has not been added yet. Verified student reviews will appear after enrollment cycles open.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#101827] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">{rev.studentName}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {rev.batchLabel} · {rev.date}
                    </p>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sticky Pricing & Enrollment Card (Sections E & G) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] overflow-hidden">
            <div className="p-4 pb-0">
              <MediaFrame
                src={course.thumbnailUrl}
                alt={course.title}
                aspectClass="aspect-[4/3]"
                fallbackTitle={course.title}
              />
            </div>
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <div className="tabular-nums font-mono">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    {course.isFree ? 'Free' : `৳${course.priceBdt.toLocaleString()}`}
                  </span>
                  {hasDiscount && (
                    <span className="ml-2 text-sm text-slate-400 line-through">
                      ৳{course.originalPriceBdt.toLocaleString()}
                    </span>
                  )}
                </div>
                {hasDiscount && (
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {discountPercent}% off
                  </span>
                )}
              </div>

              {/* E. Course Features strictly matching actual course data */}
              <div className="mt-5 space-y-2.5 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                <div className="flex justify-between">
                  <span>Delivery Format</span>
                  <span className="font-medium text-slate-900 dark:text-white">{course.deliveryType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Batch Duration</span>
                  <span className="font-medium text-slate-900 dark:text-white">{course.durationMonths} Months</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Lessons</span>
                  <span className="font-medium text-slate-900 dark:text-white">{course.totalLessons} Classes</span>
                </div>
                <div className="flex justify-between">
                  <span>Evaluated Exams</span>
                  <span className="font-medium text-slate-900 dark:text-white">{course.totalExams} Tests</span>
                </div>
                <div className="flex justify-between">
                  <span>Batch Code</span>
                  <span className="font-mono font-medium text-slate-900 dark:text-white">{course.batchCode}</span>
                </div>
              </div>

              {/* G. Pricing & Enrollment CTA */}
              <div className="mt-6 space-y-2.5">
                {isEnrolled ? (
                  <Link
                    to="/dashboard/my-courses"
                    className="w-full inline-flex items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-sm font-semibold transition-colors"
                  >
                    Open in My Courses
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => enrollInCourse(course.id)}
                    className="w-full inline-flex items-center justify-center rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-3 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {course.isFree ? 'Enroll Free in Demo Workspace' : 'Unlock in Demo Workspace'}
                  </button>
                )}

                <Link
                  to="/register"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Create Student Account</span>
                </Link>

                <Link
                  to="/dashboard/exams"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Try Sample Assessment</span>
                </Link>
              </div>

              <p className="mt-4 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Phase 1 Demo Preview: No live payment checkout is processed here. Unlocking adds this program to your local Demo Workspace.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Free Lesson Preview Modal */}
      <Modal
        open={previewLesson !== null}
        onClose={() => setPreviewLesson(null)}
        title={previewLesson ? (language === 'bn' ? previewLesson.titleBn : previewLesson.title) : ''}
        description="Free Curriculum Lesson Preview · Sample Metadata"
      >
        {previewLesson && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#101827] p-6 text-center space-y-2">
              <PlayCircle className="w-9 h-9 text-[#176B9A] dark:text-[#20B8C5] mx-auto" />
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Video Player & Interactive Lesson Notes Available in Student Portal
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Duration: {previewLesson.durationMinutes} min · Practice Set: {previewLesson.mcqCount} MCQs
                {previewLesson.hasPdfNotes ? ' · Annotated PDF Notes Included' : ''}
              </p>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewLesson(null)}
                className="rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/dashboard/my-courses"
                onClick={() => {
                  enrollInCourse(course.id);
                  setPreviewLesson(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Open inside Demo Portal</span>
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
