import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Loader2, RefreshCw, Search, UserCheck, UserMinus, UserPlus } from 'lucide-react';
import { FirestoreUserRecord, useApp } from '../../context/AppContext';
import {
  enrollStudentInCourse,
  fetchAllUsersForStaff,
  fetchEnrollmentsForUser,
  unenrollStudentFromCourse,
} from '../../services/courseService';

export function AdminEnrollmentManager() {
  const { user, language, courses, pushToast } = useApp();
  const isBn = language === 'bn';

  const [usersList, setUsersList] = useState<FirestoreUserRecord[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<FirestoreUserRecord | null>(null);
  const [studentEnrolledIds, setStudentEnrolledIds] = useState<string[]>([]);
  const [loadingEnrollments, setLoadingEnrollments] = useState(false);
  const [busyCourseId, setBusyCourseId] = useState<string | null>(null);

  const isStaff = user?.role === 'admin' || user?.role === 'teacher';

  const loadUsers = useCallback(async () => {
    if (!isStaff) return;
    setLoadingUsers(true);
    try {
      const list = await fetchAllUsersForStaff();
      setUsersList(list);
    } finally {
      setLoadingUsers(false);
    }
  }, [isStaff]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const loadStudentEnrollments = useCallback(async (studentUid: string) => {
    setLoadingEnrollments(true);
    try {
      const list = await fetchEnrollmentsForUser(studentUid);
      setStudentEnrolledIds(list.map((e) => e.courseId).filter(Boolean));
    } finally {
      setLoadingEnrollments(false);
    }
  }, []);

  const handleSelectStudent = (student: FirestoreUserRecord) => {
    setSelectedStudent(student);
    void loadStudentEnrollments(student.uid);
  };

  const matchedUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = usersList.filter((u) => {
      if (!q) return true;
      return (
        u.email.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q)
      );
    });
    return list.slice(0, 20);
  }, [usersList, searchQuery]);

  if (!user || !isStaff) return null;

  const handleToggleEnroll = async (courseId: string, currentlyEnrolled: boolean) => {
    if (!selectedStudent) return;
    setBusyCourseId(courseId);
    try {
      if (currentlyEnrolled) {
        await unenrollStudentFromCourse(selectedStudent.uid, courseId);
        setStudentEnrolledIds((prev) => prev.filter((id) => id !== courseId));
        pushToast(
          isBn ? 'শিক্ষার্থীর এনরোলমেন্ট বাতিল করা হয়েছে' : 'Student unenrolled from course',
          'info'
        );
      } else {
        await enrollStudentInCourse(selectedStudent.uid, courseId, user.uid);
        setStudentEnrolledIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
        pushToast(
          isBn ? 'শিক্ষার্থীকে কোর্সে এনরোল করা হয়েছে' : 'Student enrolled in course',
          'success'
        );
      }
    } finally {
      setBusyCourseId(null);
    }
  };

  return (
    <div className="rounded-xl border border-[#20B8C5]/30 bg-white dark:bg-[#101827] overflow-hidden">
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#20B8C5]" />
            <span>
              {isBn
                ? 'শিক্ষার্থী এনরোলমেন্ট ম্যানেজার (Admin / Teacher)'
                : 'Student Enrollment Manager'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isBn
              ? 'ইমেইল বা ফোন নম্বর দিয়ে শিক্ষার্থী খুঁজে কোর্সে ভর্তি বা বাতিল করুন।'
              : 'Search a student by email or phone number to enroll or unenroll them in courses.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadUsers()}
          disabled={loadingUsers}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loadingUsers ? 'animate-spin' : ''}`} />
          <span>{isBn ? 'রিফ্রেশ' : 'Refresh'}</span>
        </button>
      </div>

      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Student Search & Picker */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isBn ? 'ইমেইল, ফোন বা নাম লিখুন...' : 'Search by email, phone, or name...'
              }
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/10 max-h-72 overflow-y-auto">
            {loadingUsers ? (
              <div className="p-4 text-center text-xs text-slate-500">
                {isBn ? 'শিক্ষার্থী তালিকা লোড হচ্ছে...' : 'Loading accounts...'}
              </div>
            ) : matchedUsers.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                {isBn ? 'কোনো শিক্ষার্থী পাওয়া যায়নি।' : 'No matching users found.'}
              </div>
            ) : (
              matchedUsers.map((stu) => {
                const active = selectedStudent?.uid === stu.uid;
                return (
                  <button
                    key={stu.uid}
                    type="button"
                    onClick={() => handleSelectStudent(stu)}
                    className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#20B8C5]/15'
                        : 'hover:bg-slate-50 dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {stu.name}
                      </span>
                      <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 shrink-0">
                        {stu.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{stu.email}</p>
                    {stu.phone && (
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {stu.phone}
                      </p>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Course Enrollment Toggles */}
        <div className="lg:col-span-7">
          {!selectedStudent ? (
            <div className="h-full min-h-[180px] rounded-xl border border-dashed border-slate-200 dark:border-white/15 p-6 flex flex-col items-center justify-center text-center">
              <UserPlus className="w-7 h-7 text-[#20B8C5] mb-2" />
              <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                {isBn
                  ? 'বাম পাশ থেকে একজন শিক্ষার্থী নির্বাচন করুন'
                  : 'Select a student from the list'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {isBn
                  ? 'নির্বাচিত শিক্ষার্থীর কোর্স এনরোলমেন্ট এখান থেকে নিয়ন্ত্রণ করা যাবে।'
                  : 'You can grant or remove course access immediately.'}
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/10">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {selectedStudent.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {selectedStudent.email} {selectedStudent.phone ? `· ${selectedStudent.phone}` : ''}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#176B9A] dark:text-[#20B8C5]">
                  {studentEnrolledIds.length} {isBn ? 'টি কোর্সে ভর্তি' : 'enrolled'}
                </span>
              </div>

              {loadingEnrollments ? (
                <div className="py-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isBn ? 'এনরোলমেন্ট লোড হচ্ছে...' : 'Loading enrollments...'}</span>
                </div>
              ) : courses.length === 0 ? (
                <p className="py-4 text-xs text-slate-500 text-center">
                  {isBn
                    ? 'প্রথমে কোর্স ম্যানেজার থেকে কোর্স তৈরি করুন।'
                    : 'No courses in Firestore yet. Create or import courses first.'}
                </p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {courses.map((course) => {
                    const isEnrolled = studentEnrolledIds.includes(course.id);
                    const isBusy = busyCourseId === course.id;
                    return (
                      <div
                        key={course.id}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {isBn && course.titleBn ? course.titleBn : course.title}
                          </p>
                          <p className="text-[11px] text-slate-500 font-mono">
                            {course.category} · ৳{course.price.toLocaleString()}
                            {!course.isPublished ? ` · ${isBn ? 'ড্রাফট' : 'Draft'}` : ''}
                          </p>
                        </div>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleToggleEnroll(course.id, isEnrolled)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 disabled:opacity-50 ${
                            isEnrolled
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 hover:bg-rose-500/25'
                              : 'bg-[#176B9A] hover:bg-[#135982] text-white'
                          }`}
                        >
                          {isBusy ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : isEnrolled ? (
                            <UserMinus className="w-3.5 h-3.5" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isEnrolled
                              ? isBn
                                ? 'বাতিল করুন'
                                : 'Unenroll'
                              : isBn
                              ? 'এনরোল করুন'
                              : 'Enroll'}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
