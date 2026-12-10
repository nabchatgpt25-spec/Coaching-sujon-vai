import React, { useState } from 'react';
import { Calendar, CheckCircle2, FilePlus2, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMMUNITY_POSTS } from '../../data/demoData';
import { StatCard } from '../../components/ui/Primitives';
import { AdminRoleManager } from '../../components/portal/AdminRoleManager';
import { AdminEnrollmentManager } from '../../components/portal/AdminEnrollmentManager';
import { AdminCourseManager } from '../../components/portal/AdminCourseManager';

export function TeacherWorkspacePage() {
  const { user, language, courses, pushToast } = useApp();
  const isBn = language === 'bn';
  const [liveTopic, setLiveTopic] = useState('');
  const [liveTime, setLiveTime] = useState('Dec 12 · 08:30 PM BST');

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
  const publishedCount = courses.filter((c) => c.isPublished).length;

  const scheduleLiveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveTopic.trim()) return;
    pushToast(
      isBn ? `লাইভ ক্লাস শিডিউল হয়েছে: ${liveTopic}` : `Live class scheduled: ${liveTopic} (${liveTime})`,
      'success'
    );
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
    pushToast(isBn ? 'অফিসিয়াল উত্তর প্রকাশিত হয়েছে' : 'Official faculty reply posted', 'success');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {user?.role === 'admin'
            ? isBn
              ? 'টিচার ও অ্যাডমিন ড্যাশবোর্ড'
              : 'Teacher & Admin Dashboard'
            : isBn
            ? 'টিচার ড্যাশবোর্ড'
            : 'Teacher Dashboard'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {isBn
            ? 'শিক্ষার্থীদের কোর্স এনরোলমেন্ট, কোর্স ও ভিডিও লেসন, এবং প্রশ্নব্যাংক পরিচালনা করুন।'
            : 'Manage student enrollments, Firestore courses and video lessons, live schedules, and doubts.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label={isBn ? 'মোট কোর্স (Firestore)' : 'Firestore Courses'}
          value={courses.length}
          subtext={isBn ? `${publishedCount}টি প্রকাশিত` : `${publishedCount} published`}
          accentTone="cyan"
        />
        <StatCard
          label={isBn ? 'ভূমিকা' : 'Role'}
          value={(user?.role ?? 'teacher').toUpperCase()}
          subtext={user?.email ?? ''}
        />
        <StatCard
          label={isBn ? 'খোলা প্রশ্ন' : 'Open Student Doubts'}
          value={openDoubtsCount}
          subtext={isBn ? 'নমুনা ডাউট কিউ' : 'Sample doubt queue'}
          accentTone="violet"
        />
        <StatCard
          label={isBn ? 'ড্রাফট প্রশ্ন' : 'Draft Questions'}
          value={draftQuestions.length}
          subtext={isBn ? 'লোকাল প্রিভিউ' : 'Local draft queue'}
          accentTone="emerald"
        />
      </div>

      {/* Real Firestore Student Enrollment Tool (Admin & Teacher) */}
      <AdminEnrollmentManager />

      {/* Real Firestore Course & Lesson Manager (Admin & Teacher) */}
      <AdminCourseManager />

      {/* Admin-only User Role Manager */}
      {user?.role === 'admin' && <AdminRoleManager />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Question Bank Draft Queue */}
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <FilePlus2 className="w-4 h-4 text-[#20B8C5]" />
                <span>{isBn ? 'প্রশ্নব্যাংক ড্রাফট কিউ (ডেমো)' : 'Question Bank Draft Queue (Demo)'}</span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setDraftQuestions((prev) => [
                    {
                      id: `dq_${Date.now()}`,
                      chapter: 'Thermodynamics',
                      stem: 'Adiabatic expansion work done by monoatomic ideal gas (Sample)',
                      status: 'Pending Review',
                    },
                    ...prev,
                  ]);
                  pushToast(isBn ? 'ড্রাফট প্রশ্ন যুক্ত হয়েছে' : 'Draft question added', 'success');
                }}
                className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5] hover:underline cursor-pointer"
              >
                {isBn ? '+ নতুন ড্রাফট MCQ' : '+ Add Draft MCQ'}
              </button>
            </div>
            <div className="space-y-2.5">
              {draftQuestions.map((dq) => (
                <div
                  key={dq.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-slate-100 dark:border-white/10 px-4 py-3 text-sm"
                >
                  <div className="min-w-0">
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
              <span>{isBn ? 'লাইভ ক্লাস শিডিউল (ডেমো)' : 'Schedule Live Class (Demo)'}</span>
            </h2>
            <input
              type="text"
              value={liveTopic}
              onChange={(e) => setLiveTopic(e.target.value)}
              placeholder={isBn ? 'ক্লাসের বিষয় লিখুন...' : 'Live session title...'}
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
              {isBn ? 'নোটিশ প্রকাশ করুন' : 'Publish Schedule Notice'}
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#8A68E8]" />
              <span>{isBn ? 'শিক্ষার্থীদের প্রশ্ন (ডেমো)' : 'Student Doubts (Demo)'}</span>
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
                    {post.resolved ? (isBn ? 'সমাধানকৃত' : 'Resolved') : isBn ? 'খোলা' : 'Open'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {post.authorName} · {post.batchLabel}
                </p>
                {post.officialReply && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-[#101827] rounded-md px-2.5 py-1.5 border border-slate-200 dark:border-white/10">
                    {post.officialReply}
                  </p>
                )}

                {replyTargetId === post.id ? (
                  <form onSubmit={(e) => submitOfficialReply(e, post.id)} className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={isBn ? 'উত্তর লিখুন...' : 'Write official faculty clarification...'}
                      className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="rounded-md bg-[#176B9A] text-white px-3 py-1 text-[11px] font-semibold cursor-pointer"
                      >
                        {isBn ? 'প্রকাশ করুন' : 'Publish Reply'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReplyTargetId(null);
                          setReplyText('');
                        }}
                        className="text-[11px] text-slate-500 hover:underline cursor-pointer"
                      >
                        {isBn ? 'বাতিল' : 'Cancel'}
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
                    <span>
                      {post.resolved
                        ? isBn
                          ? 'উত্তর সম্পাদনা'
                          : 'Edit Official Reply'
                        : isBn
                        ? 'উত্তর দিন'
                        : 'Post Official Reply'}
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
