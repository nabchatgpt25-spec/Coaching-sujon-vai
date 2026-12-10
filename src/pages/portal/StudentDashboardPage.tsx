import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  Clock,
  GraduationCap,
  MoreHorizontal,
  PlayCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TRACK_LABELS } from '../../data/translations';
import {
  Avatar,
  Card,
  GlowingDualAreaChart,
  PairedHatchedBarChart,
  SegmentDonutChart,
  SegmentedTabs,
  SparklineArea,
  VerticalSubjectColumns,
} from '../../components/ui';

type MobileTab = 'overview' | 'tasks' | 'performance';

export function StudentDashboardPage() {
  const {
    authReady,
    user,
    language,
    courses,
    enrolledCourseIds,
    pendingRequestCourseIds,
    completedLessonIds,
    examResults,
    studyTasks,
    toggleStudyTask,
  } = useApp();

  const [mobileTab, setMobileTab] = useState<MobileTab>('overview');
  const [mobileStudyMode, setMobileStudyMode] = useState<'study' | 'test'>('study');
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [perfFilter, setPerfFilter] = useState<'Tests' | 'Reading' | 'Quizzes' | 'Revision'>('Tests');

  if (authReady && !user) {
    return <Navigate to="/login" replace />;
  }

  const isBn = language === 'bn';
  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));
  const displayName = user?.name ?? (isBn ? 'শিক্ষার্থী' : 'Student');
  const targetTrack = user?.targetTrack ?? 'engineering';
  const targetYear = user?.targetYear ?? '2026';

  const completedTasksCount = studyTasks.filter((t) => t.completed).length;
  const pendingTasksCount = Math.max(0, studyTasks.length - completedTasksCount);
  const tasksCompletionPct =
    studyTasks.length > 0 ? Math.round((completedTasksCount / studyTasks.length) * 100) : 0;

  const avgAccuracy =
    examResults.length > 0
      ? Math.round(examResults.reduce((acc, r) => acc + r.accuracyPercent, 0) / examResults.length)
      : 0;

  const totalExamMinutes = examResults.reduce((acc, r) => acc + (r.timeSpentMinutes || 0), 0);
  const totalTaskMinutes = studyTasks
    .filter((t) => t.completed)
    .reduce((acc, t) => acc + (t.durationMinutes || 0), 0);
  const totalStudiedHours = ((totalExamMinutes + totalTaskMinutes) / 60).toFixed(1);

  const calendarDays = [
    { num: '01', day: isBn ? 'রবি' : 'Sun' },
    { num: '02', day: isBn ? 'সোম' : 'Mon' },
    { num: '03', day: isBn ? 'মঙ্গল' : 'Tue' },
    { num: '04', day: isBn ? 'বুধ' : 'Wed' },
    { num: '05', day: isBn ? 'বৃহ' : 'Thu' },
    { num: '06', day: isBn ? 'শুক্র' : 'Fri' },
  ];

  const barChartData =
    examResults.length > 0
      ? examResults.slice(0, 5).map((r, i) => ({
          label: `#${i + 1}`,
          past: Math.max(0, r.accuracyPercent - 10),
          recent: r.accuracyPercent,
        }))
      : [
          { label: '#1', past: 0, recent: 0 },
          { label: '#2', past: 0, recent: 0 },
          { label: '#3', past: 0, recent: 0 },
          { label: '#4', past: 0, recent: 0 },
          { label: '#5', past: 0, recent: 0 },
        ];

  const donutCompletedPct = studyTasks.length > 0 ? tasksCompletionPct : 0;
  const donutPendingPct = studyTasks.length > 0 ? 100 - tasksCompletionPct : 0;

  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* 1. MOBILE INTERFACE (< lg)                                            */}
      {/* ===================================================================== */}
      <div className="lg:hidden space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar name={displayName} src={user?.avatarUrl} size="md" />
            <div className="min-w-0">
              <p className="text-base font-bold text-slate-900 dark:text-white truncate">
                {displayName.split(' ')[0]}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isBn ? 'স্বাগতম' : 'Welcome Back'}
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#171821] p-0.5 text-xs shrink-0">
            <button
              type="button"
              onClick={() => setMobileStudyMode('study')}
              className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                mobileStudyMode === 'study'
                  ? 'bg-[#F97316] text-white'
                  : 'text-slate-500 dark:text-slate-300'
              }`}
            >
              {isBn ? 'পড়াশোনা' : 'Study'}
            </button>
            <button
              type="button"
              onClick={() => setMobileStudyMode('test')}
              className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                mobileStudyMode === 'test'
                  ? 'bg-[#1E293B] text-white'
                  : 'text-slate-500 dark:text-slate-300'
              }`}
            >
              {isBn ? 'পরীক্ষা' : 'Test'}
            </button>
          </div>
        </div>

        <SegmentedTabs<MobileTab>
          ariaLabel={isBn ? 'ড্যাশবোর্ড ভিউ' : 'Mobile dashboard view'}
          value={mobileTab}
          onChange={setMobileTab}
          options={[
            { value: 'overview', label: isBn ? 'একনজরে' : 'Overview' },
            { value: 'tasks', label: isBn ? 'আজকের কাজ' : 'Tasks' },
            { value: 'performance', label: isBn ? 'ফলাফল' : 'Performance' },
          ]}
        />

        {mobileTab === 'overview' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#F97316]/25 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FFEDD5]/70 dark:from-[#171821] dark:via-[#171821] dark:to-[#F97316]/15 p-5 flex items-center justify-between gap-4">
              <div className="space-y-2.5 min-w-0">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {isBn ? 'আমার কোর্স ড্যাশবোর্ড' : 'My Learning Hub'}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {enrolledCourses.length > 0
                    ? isBn
                      ? `আপনি বর্তমানে ${enrolledCourses.length}টি কোর্সে এনরোলকৃত আছেন।`
                      : `You are currently enrolled in ${enrolledCourses.length} course(s).`
                    : pendingRequestCourseIds.length > 0
                    ? isBn
                      ? `${pendingRequestCourseIds.length}টি ভর্তির অনুরোধ অনুমোদনের অপেক্ষায় আছে।`
                      : `${pendingRequestCourseIds.length} enrollment request(s) pending approval.`
                    : isBn
                    ? 'আপনি এখনো কোনো কোর্সে এনরোল করেননি।'
                    : 'You have 0 enrolled courses yet.'}
                </p>
                <Link
                  to={enrolledCourses.length > 0 ? '/dashboard/my-courses' : '/courses'}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/50 bg-white dark:bg-[#111218] px-3.5 py-1.5 text-xs font-semibold text-[#EA580C] dark:text-[#FB923C]"
                >
                  <span>
                    {enrolledCourses.length > 0
                      ? isBn
                        ? 'আমার কোর্স খুলুন'
                        : 'Open My Courses'
                      : isBn
                      ? 'কোর্স দেখুন'
                      : 'Browse Courses'}
                  </span>
                  <PlayCircle className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-[#1E293B] text-[#F97316] flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
            </div>

            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                  {isBn ? 'আমার এনরোলকৃত কোর্সসমূহ' : 'MY ENROLLED COURSES'}
                </p>
                <Link
                  to="/dashboard/my-courses"
                  className="text-xs font-medium text-[#176B9A] dark:text-[#20B8C5] hover:underline"
                >
                  {isBn ? 'সব দেখুন' : 'View all'}
                </Link>
              </div>

              {enrolledCourses.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 dark:border-white/15 p-4 text-center space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isBn
                      ? 'কোর্স ক্যাটালগ থেকে এনরোল অনুরোধ পাঠান অথবা অ্যাডমিনের সাথে যোগাযোগ করুন।'
                      : 'Request enrollment on any course page to unlock your classes here.'}
                  </p>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline"
                  >
                    <span>{isBn ? 'কোর্স ক্যাটালগ দেখুন' : 'Explore Courses'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {enrolledCourses.map((course) => (
                    <Link
                      key={course.id}
                      to="/dashboard/my-courses"
                      className="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#111218] p-3"
                    >
                      <div className="w-1 h-9 rounded-full bg-[#20B8C5] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {isBn && course.titleBn ? course.titleBn : course.title}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">{course.category}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}

        {mobileTab === 'tasks' && (
          <div className="space-y-4">
            <Card className="flex flex-col items-center text-center space-y-4">
              <div className="w-full text-left">
                <p className="text-xs font-semibold tracking-wider text-slate-500">
                  {isBn ? 'স্টাডি প্ল্যানার টাস্ক' : 'STUDY PLANNER TASKS'}
                </p>
              </div>
              <div className="relative inline-flex items-center justify-center w-36 h-36">
                <svg width="144" height="144" className="-rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    fill="transparent"
                    stroke="#E2E8F0"
                    className="dark:stroke-white/10"
                    strokeWidth="14"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    fill="transparent"
                    stroke="#F97316"
                    strokeWidth="14"
                    strokeDasharray={2 * Math.PI * 58}
                    strokeDashoffset={2 * Math.PI * 58 * (1 - tasksCompletionPct / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="text-[11px] text-slate-500">{isBn ? 'সম্পন্ন' : 'Completed'}</p>
                  <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {tasksCompletionPct}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-600 dark:text-slate-300">
                <span>
                  {isBn ? `অপেক্ষমাণ: ${pendingTasksCount}` : `Pending: ${pendingTasksCount}`}
                </span>
                <span>·</span>
                <span>
                  {isBn ? `মোট টাস্ক: ${studyTasks.length}` : `Total: ${studyTasks.length}`}
                </span>
              </div>
              <Link
                to="/dashboard/planner"
                className="w-full rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white py-2.5 text-xs font-semibold text-center"
              >
                {isBn ? 'প্ল্যানার খুলুন' : 'Open Study Planner'}
              </Link>
            </Card>
          </div>
        )}

        {mobileTab === 'performance' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['Tests', 'Reading', 'Quizzes', 'Revision'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPerfFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    perfFilter === tab
                      ? 'bg-[#F97316] text-white'
                      : 'bg-white dark:bg-[#171821] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Card padding="p-4" className="space-y-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {isBn ? 'সম্পন্ন লেসন' : 'Completed Lessons'}
                </p>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${completedLessonIds.length > 0 ? 100 : 0}%` }}
                  />
                </div>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {completedLessonIds.length} {isBn ? 'টি লেসন' : 'lessons'}
                </p>
              </Card>
              <Card padding="p-4" className="space-y-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {isBn ? 'পরীক্ষার নির্ভুলতা' : 'Exam Accuracy'}
                </p>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div className="h-full bg-[#F97316] rounded-full" style={{ width: `${avgAccuracy}%` }} />
                </div>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {avgAccuracy}% ({examResults.length} {isBn ? 'টি পরীক্ষা' : 'runs'})
                </p>
              </Card>
            </div>

            <Card className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-slate-500">
                {isBn ? 'অধ্যয়ন সময়' : 'ACTIVITY BREAKDOWN'}
              </p>
              <VerticalSubjectColumns
                columns={[
                  { label: isBn ? 'পড়া' : 'Reading', minutes: totalTaskMinutes, heightPct: totalTaskMinutes > 0 ? 60 : 0, iconKey: 'reading' },
                  { label: isBn ? 'কুইজ' : 'Quizzes', minutes: totalExamMinutes, heightPct: totalExamMinutes > 0 ? 60 : 0, iconKey: 'quizzes' },
                  { label: isBn ? 'রিভিশন' : 'Revision', minutes: 0, heightPct: 0, iconKey: 'revision' },
                  { label: isBn ? 'টেস্ট' : 'Test', minutes: totalExamMinutes, heightPct: totalExamMinutes > 0 ? 60 : 0, iconKey: 'test' },
                ]}
              />
            </Card>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 2. DARK DESKTOP DASHBOARD (lg+)                                       */}
      {/* ===================================================================== */}
      <div className="hidden lg:dark:block rounded-2xl bg-[#111218] border border-white/10 p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-white uppercase">
                {isBn ? 'শিক্ষার্থী ড্যাশবোর্ড' : 'DASHBOARD'}
              </h1>
              <span className="text-[#8B5CF6] font-mono text-lg tracking-widest select-none">//</span>
            </div>
            <p className="text-xs text-slate-400">
              {isBn ? TRACK_LABELS[targetTrack].bn : TRACK_LABELS[targetTrack].en} ·{' '}
              {isBn ? 'লক্ষ্য' : 'Target'} {targetYear}
            </p>
          </div>
          <Link
            to="/dashboard/planner"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#171821] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-[#1E202C] transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>{isBn ? 'স্টাডি প্ল্যানার' : 'Study Planner'}</span>
          </Link>
        </div>

        {/* Row 1: 5 Metric Cards computed strictly from real state */}
        <div className="grid grid-cols-5 gap-4">
          {[
            {
              label: isBn ? 'এনরোলকৃত কোর্স' : 'Enrolled Courses',
              value: `${enrolledCourses.length}`,
              delta:
                pendingRequestCourseIds.length > 0
                  ? `${pendingRequestCourseIds.length} pending`
                  : 'Firestore',
              pts: [0, 0, 0, enrolledCourses.length],
            },
            {
              label: isBn ? 'সম্পন্ন লেসন' : 'Lessons Completed',
              value: `${completedLessonIds.length}`,
              delta: isBn ? 'সেশন' : 'session',
              pts: [0, 0, 0, completedLessonIds.length],
            },
            {
              label: isBn ? 'অধ্যয়ন সময়' : 'Logged Study Hours',
              value: `${totalStudiedHours}h`,
              delta: `${studyTasks.length} tasks`,
              pts: [0, 0, 0, Number(totalStudiedHours)],
            },
            {
              label: isBn ? 'মডেল টেস্ট' : 'Exam Attempts',
              value: `${examResults.length}`,
              delta: isBn ? 'অংশগ্রহণ' : 'attempts',
              pts: [0, 0, 0, examResults.length],
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/10 bg-[#171821] p-4 flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-[11px] text-slate-400">{kpi.label}</p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-white font-mono tabular-nums">{kpi.value}</span>
                  <span className="text-[11px] font-mono text-slate-400">({kpi.delta})</span>
                </div>
              </div>
              <SparklineArea points={kpi.pts} color="#8B5CF6" />
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-[#171821] p-4 flex flex-col items-center justify-between">
            <div className="w-full">
              <p className="text-[11px] text-slate-400">
                {isBn ? 'গড় পরীক্ষার নির্ভুলতা' : 'Average Accuracy'}
              </p>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-white font-mono tabular-nums">{avgAccuracy}%</span>
              </div>
            </div>
            <div className="relative inline-flex items-center justify-center w-16 h-16">
              <svg width="64" height="64" className="-rotate-90">
                <circle cx="32" cy="32" r="25" fill="transparent" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="transparent"
                  stroke="#8B5CF6"
                  strokeWidth="6"
                  strokeDasharray={2 * Math.PI * 25}
                  strokeDashoffset={2 * Math.PI * 25 * (1 - avgAccuracy / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-xs font-mono font-semibold text-white">{avgAccuracy}%</span>
            </div>
          </div>
        </div>

        {/* Row 2: Enrolled Courses ONLY (never fallback to unenrolled courses) */}
        <div className="grid grid-cols-12 gap-5 items-stretch">
          <div className="col-span-7 rounded-2xl border border-white/10 bg-[#171821] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  {isBn ? 'অধ্যয়ন অগ্রগতি' : 'Student Progress Analytics'}
                </h2>
                <p className="mt-1 text-sm font-semibold text-white">
                  {examResults.length > 0
                    ? isBn
                      ? `${examResults.length}টি পরীক্ষার রেকর্ড পাওয়া গেছে`
                      : `${examResults.length} recorded exam result(s)`
                    : isBn
                    ? 'এখনো কোনো পরীক্ষার রেকর্ড নেই'
                    : 'No exam attempts recorded yet'}
                </p>
              </div>
            </div>
            <GlowingDualAreaChart />
          </div>

          <div className="col-span-5 rounded-2xl border border-white/10 bg-[#171821] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                {isBn ? 'আমার এনরোলকৃত কোর্সসমূহ' : 'My Enrolled Courses'}
              </h2>
              <Link
                to={enrolledCourses.length > 0 ? '/dashboard/my-courses' : '/courses'}
                className="text-xs text-[#A78BFA] hover:underline"
              >
                {enrolledCourses.length > 0
                  ? isBn
                    ? 'সব দেখুন'
                    : 'View all'
                  : isBn
                  ? 'কোর্স খুঁজুন'
                  : 'Browse catalog'}
              </Link>
            </div>
            {enrolledCourses.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#1B1D29] p-5 text-center space-y-2.5 my-auto">
                <p className="text-xs text-slate-300">
                  {isBn
                    ? 'আপনি এখনো কোনো কোর্সে এনরোল করেননি।'
                    : 'You have 0 enrolled courses yet.'}
                </p>
                {pendingRequestCourseIds.length > 0 && (
                  <p className="text-[11px] text-[#F97316]">
                    {isBn
                      ? `${pendingRequestCourseIds.length}টি ভর্তির অনুরোধ অপেক্ষমাণ রয়েছে।`
                      : `${pendingRequestCourseIds.length} pending enrollment request(s).`}
                  </p>
                )}
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-3.5 py-2 text-[11px] font-semibold"
                >
                  {isBn ? 'কোর্সসমূহ দেখুন' : 'Browse Courses'}
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {enrolledCourses.slice(0, 4).map((course) => (
                  <div
                    key={course.id}
                    className="rounded-xl border border-white/10 bg-[#1B1D29] p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <p className="text-[10px] font-mono uppercase text-[#20B8C5]">{course.category}</p>
                      <h3 className="mt-1 text-xs font-semibold text-white line-clamp-2">
                        {isBn && course.titleBn ? course.titleBn : course.title}
                      </h3>
                    </div>
                    <Link
                      to="/dashboard/my-courses"
                      className="w-full inline-flex items-center justify-center rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap"
                    >
                      {isBn ? 'ক্লাস খুলুন' : 'Open Class'}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Row 3: Recent Assessments Table */}
        <div className="rounded-2xl border border-white/10 bg-[#171821] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              {isBn ? 'সাম্প্রতিক মূল্যায়নসমূহ' : 'Recent Assessments'}
            </h2>
            <Link to="/dashboard/results" className="text-xs text-[#A78BFA] hover:underline">
              {isBn ? 'বিস্তারিত ফলাফল' : 'Full Analytics'}
            </Link>
          </div>
          {examResults.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              {isBn
                ? 'এখনো কোনো পরীক্ষা দেওয়া হয়নি। ফলাফল দেখতে পরীক্ষা কেন্দ্র থেকে মডেল টেস্ট দিন।'
                : 'No assessments submitted yet. Take an exam from Examinations to see your scores here.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-3 px-5 font-medium">#</th>
                    <th className="py-3 px-4 font-medium">{isBn ? 'পরীক্ষা' : 'Assessment'}</th>
                    <th className="py-3 px-4 font-medium">{isBn ? 'তারিখ' : 'Date'}</th>
                    <th className="py-3 px-4 font-medium">{isBn ? 'নম্বর' : 'Score'}</th>
                    <th className="py-3 px-5 font-medium text-right">{isBn ? 'দেখুন' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {examResults.map((res, idx) => (
                    <tr key={res.id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-5 font-mono text-slate-400">{idx + 1}</td>
                      <td className="py-3.5 px-4 font-medium text-white">{res.examTitle}</td>
                      <td className="py-3.5 px-4 text-slate-400">{res.date}</td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[#A78BFA]">
                        {res.score}/{res.totalMarks} ({res.accuracyPercent}%)
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <Link to="/dashboard/results" className="text-[#A78BFA] hover:underline font-medium">
                          {isBn ? 'বিস্তারিত' : 'Inspect'}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. LIGHT DESKTOP DASHBOARD (lg+ & light)                              */}
      {/* ===================================================================== */}
      <div className="hidden lg:block dark:hidden space-y-6">
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Left 8 Columns */}
          <div className="col-span-8 space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                {
                  title: isBn ? 'এনরোলকৃত কোর্স' : 'Enrolled Courses',
                  value: `${enrolledCourses.length}`,
                  delta: `${pendingRequestCourseIds.length} ${isBn ? 'অপেক্ষমাণ' : 'pending'}`,
                  sub: `${completedLessonIds.length} ${isBn ? 'টি লেসন সম্পন্ন' : 'lessons completed'}`,
                  bg: 'bg-[#FFF380] border-[#FDE047]',
                  to: '/dashboard/my-courses',
                  icon: BookOpen,
                },
                {
                  title: isBn ? 'স্টাডি টাস্ক' : 'Study Tasks',
                  value: `${tasksCompletionPct}%`,
                  delta: `${studyTasks.length} ${isBn ? 'টি' : 'total'}`,
                  sub: `${completedTasksCount} ${isBn ? 'টি সম্পন্ন' : 'completed'}`,
                  bg: 'bg-[#FFE4E6] border-[#FECDD3]',
                  to: '/dashboard/planner',
                  icon: Clock,
                },
                {
                  title: isBn ? 'পরীক্ষার নির্ভুলতা' : 'Exam Accuracy',
                  value: `${avgAccuracy}%`,
                  delta: `${examResults.length} ${isBn ? 'টি' : 'runs'}`,
                  sub: isBn ? 'মোট পরীক্ষার গড়' : 'Across submitted exams',
                  bg: 'bg-[#ECE9FE] border-[#DDD6FE]',
                  to: '/dashboard/results',
                  icon: ClipboardCheck,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`rounded-2xl border ${card.bg} p-5 flex flex-col justify-between gap-4`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900">
                        <Icon className="w-4 h-4 text-slate-800" />
                        <span>{card.title}</span>
                      </span>
                      <Link to={card.to} aria-label={`Open ${card.title}`} className="text-slate-500 hover:text-slate-900">
                        <MoreHorizontal className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-slate-900 font-mono tabular-nums">
                        {card.value}
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-mono font-semibold text-slate-700">
                        {card.delta}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-600 truncate">{card.sub}</span>
                      <Link
                        to={card.to}
                        className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-xs hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        {isBn ? 'বিস্তারিত →' : 'See Details →'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-12 gap-5">
              <Card className="col-span-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">
                    {isBn ? 'পরীক্ষার স্কোর প্রবণতা' : 'Exam Score Trend'}
                  </h2>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#343841]" /> {isBn ? 'পূর্ববর্তী' : 'Baseline'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#FB7185]" /> {isBn ? 'সাম্প্রতিক' : 'Accuracy'}
                    </span>
                  </div>
                </div>
                <PairedHatchedBarChart data={barChartData} />
              </Card>

              <Card className="col-span-5 flex flex-col justify-between">
                <h2 className="text-sm font-semibold text-slate-900 text-center">
                  {isBn ? 'টাস্ক সম্পন্ন অবস্থা' : 'Task Completion'}
                </h2>
                <SegmentDonutChart
                  completedPct={donutCompletedPct}
                  pendingPct={donutPendingPct}
                  overduePct={0}
                />
              </Card>
            </div>

            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">
                  {isBn ? 'স্টাডি প্ল্যানার তালিকা' : 'Study Tasks'}
                </h2>
                <Link
                  to="/dashboard/planner"
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {isBn ? 'প্ল্যানার' : 'Planner'}
                </Link>
              </div>
              {studyTasks.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-500">
                  {isBn
                    ? 'কোনো স্টাডি টাস্ক যুক্ত করা হয়নি। প্ল্যানার থেকে নতুন টাস্ক যোগ করুন।'
                    : 'No study tasks added yet. Create your first task in Study Planner.'}
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {studyTasks.map((task, idx) => (
                    <div key={task.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => toggleStudyTask(task.id)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 cursor-pointer ${
                            idx % 3 === 0
                              ? 'bg-[#ECE9FE] text-[#6D28D9]'
                              : idx % 3 === 1
                              ? 'bg-[#FFF380] text-slate-900'
                              : 'bg-[#FFE4E6] text-rose-600'
                          }`}
                        >
                          <BookOpen className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-medium text-slate-900 truncate">{task.title}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium shrink-0 ${
                          task.completed ? 'text-emerald-600' : 'text-slate-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            task.completed ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                        <span>{task.completed ? (isBn ? 'সম্পন্ন' : 'Done') : isBn ? 'চলমান' : 'In progress'}</span>
                      </span>
                      <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                        {task.durationMinutes} min
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Right 4 Columns */}
          <div className="col-span-4 space-y-6">
            <Card className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">
                  {isBn ? 'আমার কোর্সসমূহ' : 'My Courses'}
                </h2>
                <Link
                  to="/dashboard/my-courses"
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {isBn ? 'সব দেখুন' : 'View All'}
                </Link>
              </div>

              <div className="grid grid-cols-6 gap-1.5">
                {calendarDays.map((d, idx) => {
                  const active = idx === selectedDayIndex;
                  return (
                    <button
                      key={d.num}
                      type="button"
                      onClick={() => setSelectedDayIndex(idx)}
                      className={`rounded-full py-2 flex flex-col items-center justify-center text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111827] text-white font-semibold'
                          : 'bg-[#FFE4E6]/70 text-slate-700 hover:bg-[#FFE4E6]'
                      }`}
                    >
                      <span className="font-mono tabular-nums">{d.num}</span>
                      <span className="text-[10px] opacity-80">{d.day}</span>
                    </button>
                  );
                })}
              </div>

              {enrolledCourses.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500 space-y-2">
                  <p>
                    {isBn
                      ? 'আপনি এখনো কোনো কোর্সে এনরোল হননি।'
                      : 'No enrolled courses yet.'}
                  </p>
                  {pendingRequestCourseIds.length > 0 && (
                    <p className="text-[#F97316] font-medium">
                      {isBn
                        ? `${pendingRequestCourseIds.length}টি অনুরোধ অপেক্ষমাণ`
                        : `${pendingRequestCourseIds.length} request(s) pending`}
                    </p>
                  )}
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {enrolledCourses.map((course) => (
                    <Link
                      key={course.id}
                      to="/dashboard/my-courses"
                      className="py-3 flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono text-[#176B9A]">{course.category}</p>
                        <p className="text-xs font-semibold text-slate-900 group-hover:text-[#176B9A] truncate">
                          {isBn && course.titleBn ? course.titleBn : course.title}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}

              <Link
                to="/courses"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111827] hover:bg-slate-800 text-white py-2.5 text-xs font-semibold transition-colors"
              >
                <span>{isBn ? 'সকল কোর্স দেখুন' : 'Explore All Courses'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
