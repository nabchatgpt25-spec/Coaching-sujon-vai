import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INSTRUCTORS } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import { AcademicTrack } from '../../types/eduverse';
import { EmptyState, PageMeta } from '../../components/ui';

export function TeacherDetailPage() {
  const { teacherId } = useParams<{ teacherId: string }>();
  const navigate = useNavigate();
  const { language, courses, enrolledCourseIds } = useApp();
  const isBn = language === 'bn';

  const instructor = INSTRUCTORS.find((i) => i.id === teacherId);

  if (!instructor) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <PageMeta
          title="Teacher Not Found — EDUVERSE"
          description="The requested instructor profile could not be found."
        />
        <EmptyState
          title="Instructor profile not found"
          description="Return to the faculty directory to explore available sample teacher profiles."
          actionLabel="View All Teachers"
          onAction={() => navigate('/teachers')}
        />
      </div>
    );
  }

  const assignedCourses = courses.filter((c) =>
    instructor.tracks.includes(c.category.toLowerCase() as AcademicTrack)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title={`${instructor.name} — Faculty Profile | EDUVERSE`}
        description={instructor.bio}
      />

      <Link
        to="/teachers"
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All Teachers</span>
      </Link>

      {/* Profile Header Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
        {instructor.avatarUrl ? (
          <img
            src={instructor.avatarUrl}
            alt={instructor.name}
            referrerPolicy="no-referrer"
            className="w-24 h-24 rounded-2xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
          />
        ) : (
          <div className="w-24 h-24 rounded-2xl bg-[#176B9A] text-white flex items-center justify-center font-bold text-2xl shrink-0">
            {instructor.initials}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
            {instructor.roleTitle} · {instructor.institution}
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            {instructor.name}
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Subject: {isBn ? instructor.subjectBn : instructor.subjectEn} · {instructor.experienceYears} years teaching experience · Tracks:{' '}
            {instructor.tracks.map((t) => TRACK_LABELS[t].shortEn).join(', ')}
          </p>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {instructor.bio}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {instructor.teachingFocus.map((focus) => (
              <div
                key={focus}
                className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-[#F5F7FB] dark:bg-[#101827] px-3 py-2 text-xs text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{focus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Track Courses */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          {isBn ? `সংশ্লিষ্ট কোর্সসমূহ (${assignedCourses.length})` : `Track Courses (${assignedCourses.length})`}
        </h2>

        {assignedCourses.length === 0 ? (
          <EmptyState
            title={isBn ? 'এখনো কোনো কোর্স নেই' : 'No courses available yet'}
            description={
              isBn
                ? 'সকল প্রকাশিত কোর্স দেখতে কোর্স ক্যাটালগ দেখুন।'
                : 'Check the full course catalog to see upcoming batches.'
            }
            actionLabel={isBn ? 'কোর্সসমূহ দেখুন' : 'Browse Courses'}
            onAction={() => navigate('/courses')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignedCourses.map((course) => {
              const isEnrolled = enrolledCourseIds.includes(course.id);
              return (
                <div
                  key={course.id}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131F35] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono uppercase text-[#20B8C5]">{course.category}</p>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                      {isBn && course.titleBn ? course.titleBn : course.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {isBn && course.descriptionBn ? course.descriptionBn : course.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-white/10">
                    <span className="font-mono font-bold text-[#F97316]">
                      {course.price === 0 ? 'Free' : `৳${course.price.toLocaleString()}`}
                    </span>
                    <Link
                      to={`/courses/${course.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-3 py-1.5 text-xs font-semibold"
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
      </div>
    </div>
  );
}
