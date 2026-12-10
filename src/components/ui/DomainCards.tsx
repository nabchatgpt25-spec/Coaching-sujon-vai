import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShoppingBag, Star } from 'lucide-react';
import { Course, ExamItem, Instructor } from '../../types/eduverse';
import { TRACK_LABELS } from '../../data/translations';
import { useApp } from '../../context/AppContext';
import { MediaFrame } from './Primitives';
import { Badge, ProgressBar } from './Display';

export type CourseCardVariant = 'marketplace' | 'enrolled' | 'continue' | 'recommended' | 'compact-dark';

export function CourseCard({
  course,
  instructor,
  variant = 'marketplace',
  progressPercent = 0,
  lastLessonTitle,
  actionTo,
  actionLabel,
}: {
  course: Course;
  instructor?: Instructor;
  variant?: CourseCardVariant;
  progressPercent?: number;
  lastLessonTitle?: string;
  actionTo?: string;
  actionLabel?: string;
}) {
  const { language } = useApp();
  const trackInfo = TRACK_LABELS[course.track];
  const destination =
    actionTo ?? (variant === 'enrolled' || variant === 'continue' ? '/dashboard/my-courses' : `/courses/${course.id}`);

  if (variant === 'continue') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <div className="w-full sm:w-44 shrink-0">
          <MediaFrame
            src={course.thumbnailUrl}
            alt={course.title}
            aspectClass="aspect-[16/10]"
            fallbackTitle={course.title}
          />
        </div>
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'bn' ? trackInfo.shortBn : trackInfo.shortEn}
              {instructor
                ? ` · ${language === 'bn' && instructor.nameBn ? instructor.nameBn : instructor.name}`
                : ''}
            </p>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#6D28D9] dark:text-[#A78BFA]">
              {progressPercent}% complete
            </span>
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate">{course.title}</h3>
          {lastLessonTitle && (
            <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
              Last watched: {lastLessonTitle}
            </p>
          )}
          <ProgressBar value={progressPercent} tone="violet" />
          <div className="pt-1 flex justify-end">
            <Link
              to={destination}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>{actionLabel ?? 'Resume Lesson'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Picture 2 (EDUMASTER Dark Dashboard 2x2 mini-course tile)
  if (variant === 'compact-dark') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#1B1D29] overflow-hidden flex flex-col">
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#111218]">
          {course.thumbnailUrl && (
            <img
              src={course.thumbnailUrl}
              alt={course.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
          <div>
            <h3 className="text-xs font-semibold text-white truncate">{course.title}</h3>
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span className="truncate">{language === 'bn' ? trackInfo.shortBn : trackInfo.shortEn}</span>
              <span className="inline-flex items-center gap-1 font-mono text-amber-400 shrink-0">
                {course.rating} <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              </span>
            </div>
          </div>
          <Link
            to={destination}
            className="w-full inline-flex items-center justify-center rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap"
          >
            {actionLabel ?? 'Open Course'}
          </Link>
        </div>
      </div>
    );
  }

  // Picture 4 ("LMS Courses" Exact Card Layout & Visuals)
  return (
    <div className="group rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#171821] shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
      {/* Edge-to-edge top thumbnail with floating top-right white star rating pill */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#111218]">
        {course.thumbnailUrl ? (
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#6D28D9]">
            <ShoppingBag className="w-8 h-8" />
          </div>
        )}
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white text-slate-900 px-2.5 py-1 text-xs font-mono font-semibold shadow-sm">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{course.rating}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1">
            {course.title}
          </h3>
          <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="truncate">
              {instructor
                ? language === 'bn' && instructor.nameBn
                  ? instructor.nameBn
                  : instructor.name
                : language === 'bn'
                ? 'মোঃ আইয়ুব আলী সুজন'
                : 'Md Ayub Ali Sujon'}
            </span>
            <span className="font-mono tabular-nums shrink-0">
              {course.durationMonths}mo · {course.totalLessons} lessons
            </span>
          </div>
          {variant === 'enrolled' && (
            <div className="mt-3">
              <ProgressBar value={progressPercent} tone="violet" heightClass="h-1.5" />
            </div>
          )}
        </div>

        {/* Bottom Price + Rounded Purple Action Pill Button */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="font-mono tabular-nums">
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ৳{course.priceBdt.toLocaleString()}
            </span>
          </div>

          <Link
            to={destination}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white px-4 py-2 text-[11px] font-semibold tracking-wide uppercase transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{actionLabel ?? (variant === 'enrolled' ? 'Open Course' : 'View Course')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TeacherCard({ instructor }: { instructor: Instructor }) {
  const { language } = useApp();
  const isBn = language === 'bn';
  const displayName = isBn && instructor.nameBn ? instructor.nameBn : instructor.name;
  const displayInstitution =
    isBn && instructor.institutionBn ? instructor.institutionBn : instructor.institution;
  const displayBio = isBn && instructor.bioBn ? instructor.bioBn : instructor.bio;
  const displayExperience = isBn
    ? instructor.experienceBn ?? `${instructor.experienceYears} বছরের অভিজ্ঞতা`
    : instructor.experienceEn ?? `${instructor.experienceYears} yrs`;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3.5">
          {instructor.avatarUrl ? (
            <img
              src={instructor.avatarUrl}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-[#176B9A] text-white flex items-center justify-center font-semibold text-sm shrink-0">
              {instructor.initials}
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{displayName}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {isBn ? instructor.subjectBn : instructor.subjectEn} · {displayExperience}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">{displayInstitution}</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{displayBio}</p>
      </div>
      {instructor.studentsMentored > 0 && (
        <p className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 text-xs text-slate-500 tabular-nums">
          {instructor.studentsMentored.toLocaleString()} students mentored
        </p>
      )}
    </div>
  );
}

export function ExamCard({
  exam,
  onStart,
}: {
  exam: ExamItem;
  onStart: (examId: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">{exam.category}</span>
          <Badge tone={exam.status === 'live' ? 'emerald' : exam.status === 'upcoming' ? 'cyan' : 'neutral'}>
            {exam.status === 'live' ? 'Live Now' : exam.status === 'upcoming' ? 'Scheduled' : 'Completed'}
          </Badge>
        </div>
        <h3 className="mt-2.5 text-base font-semibold text-slate-900 dark:text-white">{exam.title}</h3>
        <p className="mt-2 text-xs text-slate-500 tabular-nums flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>
            {exam.questionCount} MCQs · {exam.durationMinutes} min · -{exam.negativeMarkPerWrong} wrong
          </span>
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{exam.scheduledAt}</p>
      </div>
      <button
        type="button"
        onClick={() => onStart(exam.id)}
        className="mt-5 w-full rounded-full bg-[#176B9A] hover:bg-[#135982] text-white py-2 text-xs font-semibold transition-colors cursor-pointer"
      >
        {exam.status === 'completed' ? 'Retake Demo Test' : 'Start Demo Test'}
      </button>
    </div>
  );
}
