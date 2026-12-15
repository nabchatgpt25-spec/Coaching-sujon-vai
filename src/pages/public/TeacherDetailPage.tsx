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
          title={isBn ? 'শিক্ষক পাওয়া যায়নি — Aspire Scholar' : 'Teacher Not Found — Aspire Scholar'}
          description={
            isBn
              ? 'অনুরোধকৃত শিক্ষকের প্রোফাইল পাওয়া যায়নি।'
              : 'The requested instructor profile could not be found.'
          }
        />
        <EmptyState
          title={isBn ? 'শিক্ষকের প্রোফাইল পাওয়া যায়নি' : 'Teacher profile not found'}
          description={
            isBn
              ? 'শিক্ষক পরিচিতি পাতায় ফিরে গিয়ে প্রোফাইল দেখুন।'
              : 'Return to the teachers directory to view available teacher profiles.'
          }
          actionLabel={isBn ? 'শিক্ষক পাতায় ফিরে যান' : 'Back to Teachers'}
          onAction={() => navigate('/teachers')}
        />
      </div>
    );
  }

  const displayName = isBn && instructor.nameBn ? instructor.nameBn : instructor.name;
  const displayRole = isBn && instructor.roleTitleBn ? instructor.roleTitleBn : instructor.roleTitle;
  const displayInstitution =
    isBn && instructor.institutionBn ? instructor.institutionBn : instructor.institution;
  const displaySubject = isBn ? instructor.subjectBn : instructor.subjectEn;
  const displayExperience = isBn
    ? instructor.experienceBn ?? `${instructor.experienceYears} বছরের অভিজ্ঞতা`
    : instructor.experienceEn ?? `${instructor.experienceYears} years experience`;
  const displayTracks =
    instructor.tracks.length > 0
      ? instructor.tracks
          .map((t) => (isBn ? TRACK_LABELS[t].shortBn : TRACK_LABELS[t].shortEn))
          .join(', ')
      : isBn
      ? instructor.tracksPlaceholderBn ?? '[ব্যাচ / ট্র্যাক — এখানে লিখুন]'
      : instructor.tracksPlaceholderEn ?? '[TRACKS PLACEHOLDER]';
  const displayBio = isBn && instructor.bioBn ? instructor.bioBn : instructor.bio;
  const displayFocusList =
    isBn && instructor.teachingFocusBn?.length ? instructor.teachingFocusBn : instructor.teachingFocus;

  const assignedCourses = courses.filter((c) => {
    const nameMatch =
      c.instructorName?.toLowerCase() === instructor.name.toLowerCase() ||
      (instructor.nameBn ? c.instructorName === instructor.nameBn : false);
    const trackMatch =
      instructor.tracks.length > 0 &&
      instructor.tracks.includes(c.category.toLowerCase() as AcademicTrack);
    return nameMatch || trackMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <PageMeta
        title={`${displayName} — Aspire Scholar`}
        description={displayBio}
      />

      <Link
        to="/teachers"
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{isBn ? 'আমাদের শিক্ষক পাতায় ফিরুন' : 'Back to Teachers'}</span>
      </Link>

      {/* Profile Header Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-5 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
        {instructor.avatarUrl ? (
          <img
            src={instructor.avatarUrl}
            alt={displayName}
            referrerPolicy="no-referrer"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
          />
        ) : (
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#176B9A] text-white flex items-center justify-center font-bold text-2xl shrink-0">
            {instructor.initials}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] break-words">
            {displayRole} · {displayInstitution}
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display break-words">
            {displayName}
          </h1>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 break-words">
            {isBn ? 'বিষয়:' : 'Subject:'} {displaySubject} · {displayExperience} ·{' '}
            {isBn ? 'ট্র্যাক:' : 'Tracks:'} {displayTracks}
          </p>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl break-words">
            {displayBio}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {displayFocusList.map((focus) => (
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

      {/* Assigned Courses (hidden unless real courses are assigned) */}
      {assignedCourses.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            {isBn
              ? `সংশ্লিষ্ট কোর্সসমূহ (${assignedCourses.length})`
              : `Assigned Courses (${assignedCourses.length})`}
          </h2>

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
                      {course.price === 0 ? (isBn ? 'ফ্রি' : 'Free') : `৳${course.price.toLocaleString()}`}
                    </span>
                    <Link
                      to={`/courses/${course.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-3 py-1.5 text-xs font-semibold"
                    >
                      <span>
                        {isEnrolled
                          ? isBn
                            ? 'ক্লাস দেখুন'
                            : 'Open Class'
                          : isBn
                          ? 'বিস্তারিত'
                          : 'View Course'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
