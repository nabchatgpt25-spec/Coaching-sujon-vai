import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, FilePlus2, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMMUNITY_POSTS, COURSES } from '../../data/demoData';
import { Modal } from '../../components/ui';
import { StatCard } from '../../components/ui/Primitives';
import { AdminRoleManager } from '../../components/portal/AdminRoleManager';
import { Course } from '../../types/eduverse';

export function TeacherWorkspacePage() {
  const { user, language, pushToast } = useApp();
  const isBn = language === 'bn';
  const assignedCourses = COURSES.filter((c) => c.instructorId === 'ins_rafiq');
  const [liveTopic, setLiveTopic] = useState('');
  const [liveTime, setLiveTime] = useState('Dec 12 · 08:30 PM BST');
  const [managingCourse, setManagingCourse] = useState<Course | null>(null);

  const [doubts, setDoubts] = useState(() =>
    COMMUNITY_POSTS.map((p) => ({
      ...p,
      officialReply: p.resolved ? 'Formula walkthrough & diagram explanation posted in module notes.' : '',
    }))
  );
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const [draftQuestions, setDraftQuestions] = useState([
    { id: 'dq_1', chapter: 'Rotational Dynamics', stem: 'Moment of inertia of hollow cone about symmetry axis', status: 'Pending Review' },
    { id: 'dq_2', chapter: 'Modern Physics', stem: 'De Broglie wavelength of electron accelerated by 100V', status: 'Approved' },
  ]);

  const openDoubtsCount = doubts.filter((d) => !d.resolved).length;

  const scheduleLiveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveTopic.trim()) return;
    pushToast(`Live class scheduled: ${liveTopic} (${liveTime})`, 'success');
    setLiveTopic('');
  };

  const submitOfficialReply = (e: React.FormEvent, doubtId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId
          ? { ...d, resolved: true, officialReply: replyText.trim(), repliesCount: d.repliesCount + 1 }
          : d
      )
    );
    setReplyTargetId(null);
    setReplyText('');
    pushToast('Official faculty reply posted & doubt marked resolved', 'success');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {user?.role === 'admin'
            ? isBn
              ? 'টিচার ও অ্যাডমিন ড্যাশবোর্ড'
              : 'Teacher & Admin Workspace'
            : isBn
            ? 'টিচার ড্যাশবোর্ড'
            : 'Teacher Workspace'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {user?.role === 'admin'
            ? isBn
              ? 'ব্যবহারকারীদের রোল পরিচালনা, নির্ধারিত ব্যাচ, লাইভ ক্লাস এবং শিক্ষার্থীদের প্রশ্নের উত্তর দিন।'
              : 'Manage user roles in Firestore, assigned batches, live doubt clinics, and student doubts.'
            : isBn
            ? 'নির্ধারিত ব্যাচ, লাইভ ক্লাস, ড্রাফট প্রশ্ন এবং শিক্ষার্থীদের প্রশ্নের উত্তর পরিচালনা করুন।'
            : 'Manage assigned batches, schedule live doubt clinics, review draft questions, and answer student doubts.'}
        </p>
      </div>

      {user?.role === 'admin' && <AdminRoleManager />}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Assigned Courses" value={assignedCourses.length} subtext="ENG-26-A1 active" accentTone="cyan" />
        <StatCard label="Batch Students" value="1,420" subtext="89% weekly active" />
        <StatCard label="Open Student Doubts" value={openDoubtsCount} subtext="Average reply under 2h" accentTone="violet" />
        <StatCard label="Draft Questions" value={draftQuestions.length} subtext="Synced to Question Bank" accentTone="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Assigned Courses */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-6">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              Assigned Courses & Batch Analytics
            </h2>
            <div className="space-y-3">
              {assignedCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{course.title}</p>
                    <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                      Batch {course.batchCode} · {course.enrolledCount.toLocaleString()} students · ★ {course.rating}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setManagingCourse(course)}
                    className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5 cursor-pointer whitespace-nowrap"
                  >
                    Manage Lessons
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Question Bank Draft Queue */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <FilePlus2 className="w-4 h-4 text-[#20B8C5]" />
                <span>Question Bank Draft Queue</span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setDraftQuestions((prev) => [
                    {
                      id: `dq_${Date.now()}`,
                      chapter: 'Thermodynamics',
                      stem: 'Adiabatic expansion work done by monoatomic ideal gas (Demo Draft)',
                      status: 'Pending Review',
                    },
                    ...prev,
                  ]);
                  pushToast('New draft question queued for reviewer approval', 'success');
                }}
                className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
              >
                + Add Draft MCQ
              </button>
            </div>
            <div className="space-y-2.5">
              {draftQuestions.map((dq) => (
                <div
                  key={dq.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-slate-100 dark:border-white/10 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{dq.stem}</p>
                    <p className="text-xs text-slate-500">{dq.chapter}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold whitespace-nowrap ${
                      dq.status === 'Approved' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'
                    }`}
                  >
                    {dq.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Schedule Live Class & Student Doubts */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={scheduleLiveClass}
            className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-3"
          >
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5]" />
              <span>Schedule Live Class</span>
            </h2>
            <input
              type="text"
              value={liveTopic}
              onChange={(e) => setLiveTopic(e.target.value)}
              placeholder="Live session title (e.g., Torque Doubt Clinic)"
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={liveTime}
              onChange={(e) => setLiveTime(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white py-2 text-xs font-semibold cursor-pointer"
            >
              Publish Schedule Notice
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#8A68E8]" />
              <span>Student Doubts</span>
            </h2>
            {doubts.map((post) => (
              <div
                key={post.id}
                className="rounded-lg border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{post.title}</p>
                  <span
                    className={`text-[10px] font-semibold shrink-0 ${
                      post.resolved ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'
                    }`}
                  >
                    {post.resolved ? 'Resolved' : 'Open'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {post.authorName} · {post.batchLabel}
                </p>
                {post.officialReply && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-[#101827] rounded-md px-2.5 py-1.5 border border-slate-200 dark:border-white/10">
                    Faculty Reply: {post.officialReply}
                  </p>
                )}

                {replyTargetId === post.id ? (
                  <form onSubmit={(e) => submitOfficialReply(e, post.id)} className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write official faculty clarification..."
                      className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="rounded-md bg-[#176B9A] text-white px-3 py-1 text-[11px] font-semibold cursor-pointer"
                      >
                        Publish Reply
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReplyTargetId(null);
                          setReplyText('');
                        }}
                        className="text-[11px] text-slate-500 hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setReplyTargetId(post.id);
                      setReplyText(post.officialReply || '');
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{post.resolved ? 'Edit Official Reply' : 'Post Official Reply'}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course Curriculum Quick Manager Modal */}
      <Modal
        open={Boolean(managingCourse)}
        onClose={() => setManagingCourse(null)}
        title={managingCourse?.title ?? 'Course Curriculum'}
        description={managingCourse ? `Batch ${managingCourse.batchCode} · ${managingCourse.totalLessons} total lessons` : ''}
      >
        {managingCourse && (
          <div className="space-y-4">
            {managingCourse.subjects.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {managingCourse.subjects.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] p-3.5 space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">{sub.nameEn}</p>
                    {sub.chapters.map((ch) => (
                      <p key={ch.id} className="text-xs text-slate-700 dark:text-slate-300">
                        • {ch.title} ({ch.modules.reduce((acc, m) => acc + m.lessons.length, 0)} lessons)
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                This course uses assessment-driven packs managed via Question Bank & Exam Center.
              </p>
            )}
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-white/10">
              <Link
                to="/dashboard/my-courses"
                onClick={() => setManagingCourse(null)}
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold"
              >
                Open Lesson Player
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
