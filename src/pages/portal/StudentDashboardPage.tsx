import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EXAMS, INSTRUCTORS } from '../../data/demoData';
import { TRACK_LABELS } from '../../data/translations';
import {
  Avatar,
  AvatarGroup,
  Card,
  GlowingDualAreaChart,
  PairedHatchedBarChart,
  ProgressBar,
  SegmentDonutChart,
  SegmentedTabs,
  SparklineArea,
  VerticalSubjectColumns,
} from '../../components/ui';

type MobileTab = 'overview' | 'tasks' | 'performance';

export function StudentDashboardPage() {
  const { user, language, courses, enrolledCourseIds, completedLessonIds, examResults, studyTasks, toggleStudyTask } =
    useApp();

  const [mobileTab, setMobileTab] = useState<MobileTab>('overview');
  const [mobileStudyMode, setMobileStudyMode] = useState<'study' | 'test'>('study');
  const [selectedDayIndex, setSelectedDayIndex] = useState(3);
  const [perfFilter, setPerfFilter] = useState<'Tests' | 'Reading' | 'Quizzes' | 'Revision'>('Tests');

  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));
  const displayName = user?.name ?? 'Student';
  const targetTrack = user?.targetTrack ?? 'engineering';
  const targetYear = user?.targetYear ?? '2026';
  const dailyGoalMinutes = user?.dailyGoalMinutes ?? 180;
  const todayStudiedMinutes = user?.todayStudiedMinutes ?? 0;
  const learningPoints = user?.learningPoints ?? 0;
  const studyStreakDays = user?.studyStreakDays ?? 0;
  const dailyGoalPct = Math.min(100, Math.round((todayStudiedMinutes / Math.max(1, dailyGoalMinutes)) * 100));
  const completedTasksCount = studyTasks.filter((t) => t.completed).length;
  const tasksCompletionPct = Math.round((completedTasksCount / Math.max(1, studyTasks.length)) * 100);

  const avgAccuracy =
    examResults.length > 0
      ? Math.round(examResults.reduce((acc, r) => acc + r.accuracyPercent, 0) / examResults.length)
      : 88;

  const calendarDays = [
    { num: '12', day: 'Mon' },
    { num: '13', day: 'Tue' },
    { num: '14', day: 'Wed' },
    { num: '15', day: 'Thu' },
    { num: '16', day: 'Fri' },
    { num: '17', day: 'Sat' },
  ];

  const barChartData = [
    { label: 'Mon 22', past: 62, recent: 80 },
    { label: 'Tue 23', past: 76, recent: 92 },
    { label: 'Wed 24', past: 68, recent: 84 },
    { label: 'Thu 25', past: 48, recent: 64 },
    { label: 'Fri 26', past: 72, recent: 88 },
  ];

  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* 1. MOBILE INTERFACE (< lg) — Same-to-Same Picture 3 (Orange + Navy)   */}
      {/* ===================================================================== */}
      <div className="lg:hidden space-y-5">
        {/* Top Greeting + Study/Test Mode Switch */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar name={displayName} src={user?.avatarUrl} size="md" />
            <div className="min-w-0">
              <p className="text-base font-bold text-slate-900 dark:text-white truncate">
                {displayName.split(' ')[0]} 👋
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Welcome Back</p>
            </div>
          </div>

          <div className="inline-flex rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#171821] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMobileStudyMode('study')}
              className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                mobileStudyMode === 'study'
                  ? 'bg-[#F97316] text-white'
                  : 'text-slate-500 dark:text-slate-300'
              }`}
            >
              Study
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
              Test Mode
            </button>
          </div>
        </div>

        {/* 3-Screen Mobile Switcher */}
        <SegmentedTabs<MobileTab>
          ariaLabel="Mobile dashboard view"
          value={mobileTab}
          onChange={setMobileTab}
          options={[
            { value: 'overview', label: 'Overview' },
            { value: 'tasks', label: "Today's Task" },
            { value: 'performance', label: 'Performance' },
          ]}
        />

        {/* Mobile Screen 1: Daily Goal + Learning Schedule + Upcoming Lessons */}
        {mobileTab === 'overview' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#F97316]/25 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FFEDD5]/70 dark:from-[#171821] dark:via-[#171821] dark:to-[#F97316]/15 p-5 flex items-center justify-between gap-4">
              <div className="space-y-2.5">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  Your Daily Learning Goal
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  You&apos;ve completed <span className="font-mono font-semibold">{dailyGoalPct}%</span> of today&apos;s
                  study target. Keep going!
                </p>
                <Link
                  to="/dashboard/my-courses"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/50 bg-white dark:bg-[#111218] px-3.5 py-1.5 text-xs font-semibold text-[#EA580C] dark:text-[#FB923C]"
                >
                  <span>Resume Lesson</span>
                  <PlayCircle className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-[#1E293B] text-[#F97316] flex items-center justify-center shrink-0">
                <GraduationCap className="w-8 h-8" />
              </div>
            </div>

            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                  LEARNING SCHEDULE
                </p>
                <Link to="/dashboard/planner" className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:underline">
                  Today
                </Link>
              </div>
              <div className="space-y-2.5">
                {[
                  { time: '09:00 AM', end: 'Until 10:30 AM', title: 'Rotational Dynamics', sub: 'Physics Chapter 04', bar: 'bg-[#1E293B]' },
                  { time: '10:30 AM', end: 'Until 12:00 PM', title: 'Definite Integration', sub: 'Higher Math Chapter 10', bar: 'bg-[#F97316]' },
                  { time: '12:00 PM', end: 'Until 01:20 PM', title: 'Organic Mechanisms', sub: 'Chemistry Revision', bar: 'bg-[#64748B]' },
                ].map((slot) => (
                  <Link
                    key={slot.title}
                    to="/dashboard/my-courses"
                    className="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#111218] p-3"
                  >
                    <span className="w-14 text-[11px] font-mono tabular-nums text-slate-500 shrink-0">
                      {slot.time}
                    </span>
                    <div className={`w-0.5 h-9 rounded-full ${slot.bar} shrink-0`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{slot.title}</p>
                      <p className="text-[11px] text-slate-500 truncate">{slot.sub}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </Card>

            <Card className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                UPCOMING LESSONS
              </p>
              <div className="rounded-xl border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#111218] p-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Engineering - Practice Test
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 tabular-nums">Tomorrow, 09:00 AM · 1h 30m</p>
                </div>
                <Link
                  to="/dashboard/exams"
                  className="rounded-full bg-[#1E293B] text-white px-3 py-1.5 text-[10px] font-mono tabular-nums shrink-0"
                >
                  Dec 10 · 09:00 AM
                </Link>
              </div>
            </Card>
          </div>
        )}

        {/* Mobile Screen 2: Thick Orange Circular Ring + Knowledge Hub Mail */}
        {mobileTab === 'tasks' && (
          <div className="space-y-4">
            <Card className="flex flex-col items-center text-center space-y-4">
              <div className="w-full text-left">
                <p className="text-xs font-semibold tracking-wider text-slate-500">TODAY&apos;S TASK</p>
                <p className="text-[11px] text-slate-400">Dec 08, 08:00 AM</p>
              </div>
              <div className="relative inline-flex items-center justify-center w-36 h-36">
                <svg width="144" height="144" className="-rotate-90">
                  <circle cx="72" cy="72" r="58" fill="transparent" stroke="#E2E8F0" className="dark:stroke-white/10" strokeWidth="14" />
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
                  <p className="text-[11px] text-slate-500">Completed</p>
                  <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {tasksCompletionPct}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-600 dark:text-slate-300">
                <span>Tasks: {studyTasks.length - completedTasksCount} Pending</span>
                <span>·</span>
                <span>Learning Pace: 24 topics/week</span>
              </div>
              <Link
                to="/dashboard/planner"
                className="w-full rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white py-2.5 text-xs font-semibold text-center"
              >
                View Detailed
              </Link>
            </Card>

            <Card className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-slate-500">KNOWLEDGE HUB MAIL</p>
              {INSTRUCTORS.slice(0, 3).map((ins, i) => (
                <div key={ins.id} className="flex items-start gap-3 py-2 border-t border-slate-100 dark:border-white/10">
                  <Avatar name={ins.name} src={ins.avatarUrl} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white truncate">{ins.name}</span>
                      <span className="text-[10px] text-slate-400 shrink-0">{i === 0 ? 'A few seconds ago' : 'Today'}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-2">{ins.bio}</p>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* Mobile Screen 3: Pills + Monthly Performance + 4 Orange Subject Columns */}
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

            <Card className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-slate-500">MONTHLY PERFORMANCE</p>
              <div className="h-3.5 rounded-full overflow-hidden flex gap-1">
                <div className="w-1/3 bg-[#F97316] rounded-l-full" />
                <div className="w-2/5 bg-[#1E293B]" />
                <div className="flex-1 bg-[#475569] rounded-r-full" />
              </div>
              <div className="grid grid-cols-3 text-[11px] text-slate-500 font-mono">
                <span>Oct · 23 lessons</span>
                <span>Nov · 30 lessons</span>
                <span>Dec · 10 lessons</span>
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-3">
              <Card padding="p-4" className="space-y-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">Courses</p>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div className="h-full w-3/4 bg-emerald-500 rounded-full" />
                </div>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {completedLessonIds.length} / 240 lessons
                </p>
              </Card>
              <Card padding="p-4" className="space-y-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">Assignments</p>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div className="h-full w-4/5 bg-[#F97316] rounded-full" />
                </div>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {avgAccuracy}% accuracy
                </p>
              </Card>
            </div>

            <Card className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-slate-500">SUBJECTS</p>
              <VerticalSubjectColumns />
            </Card>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 2. DARK DESKTOP DASHBOARD (lg+) — Same-to-Same Picture 2 ("EDUMASTER")*/}
      {/* ===================================================================== */}
      <div className="hidden lg:dark:block rounded-2xl bg-[#111218] border border-white/10 p-6 space-y-6">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-white uppercase">DASHBOARD</h1>
              <span className="text-[#8B5CF6] font-mono text-lg tracking-widest select-none">//</span>
            </div>
            <p className="text-xs text-slate-400">
              {language === 'bn' ? TRACK_LABELS[targetTrack].bn : TRACK_LABELS[targetTrack].en} · Target{' '}
              {targetYear}
            </p>
          </div>
          <Link
            to="/dashboard/planner"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#171821] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-[#1E202C] transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Dec 08, 2026</span>
          </Link>
        </div>

        {/* Row 1: 5 Metric Cards (4 Purple Sparklines + 1 Purple Circular Ring) */}
        <div className="grid grid-cols-5 gap-4">
          {[
            {
              label: 'Enrolled Courses',
              value: `${enrolledCourses.length}`,
              delta: '+1 active',
              pts: [12, 18, 15, 22, 20, 28, 32],
            },
            {
              label: 'Lessons Completed',
              value: `${completedLessonIds.length}`,
              delta: '+14.2%',
              pts: [10, 14, 19, 17, 25, 29, 36],
            },
            {
              label: 'Weekly Study Hours',
              value: '21.9h',
              delta: '+12.8%',
              pts: [14, 12, 21, 18, 26, 24, 34],
            },
            {
              label: 'Learning Points',
              value: learningPoints.toLocaleString(),
              delta: '+8.2%',
              pts: [15, 19, 22, 20, 27, 33, 39],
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
                  <span className="text-[11px] font-mono text-emerald-400">({kpi.delta})</span>
                </div>
              </div>
              <SparklineArea points={kpi.pts} color="#8B5CF6" />
            </div>
          ))}

          {/* 5th Card: Purple Circular Completion Rate */}
          <div className="rounded-2xl border border-white/10 bg-[#171821] p-4 flex flex-col items-center justify-between">
            <div className="w-full">
              <p className="text-[11px] text-slate-400">Average Completion Rate</p>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-white font-mono tabular-nums">{avgAccuracy}%</span>
                <span className="text-[11px] font-mono text-emerald-400">(+1.5%)</span>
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

        {/* Row 2: 2-Column Split (Glowing Purple/Blue Area Chart + 2x2 Courses Grid) */}
        <div className="grid grid-cols-12 gap-5 items-stretch">
          <div className="col-span-7 rounded-2xl border border-white/10 bg-[#171821] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Student Progress Analytics
                </h2>
                <p className="mt-1 text-sm font-semibold text-white">Weekly Study &amp; Exam Performance</p>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" /> Study Pace
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]" /> Quiz Accuracy
                </span>
              </div>
            </div>
            <GlowingDualAreaChart />
          </div>

          <div className="col-span-5 rounded-2xl border border-white/10 bg-[#171821] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                {enrolledCourses.length > 0 ? 'My Enrolled Courses' : 'Available Courses'}
              </h2>
              <Link to={enrolledCourses.length > 0 ? '/dashboard/my-courses' : '/courses'} className="text-xs text-[#A78BFA] hover:underline">
                View all
              </Link>
            </div>
            {(enrolledCourses.length > 0 ? enrolledCourses : courses).length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#1B1D29] p-5 text-center space-y-2 my-auto">
                <p className="text-xs text-slate-300">No enrolled courses yet.</p>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-3 py-1.5 text-[11px] font-semibold"
                >
                  Browse Courses
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {(enrolledCourses.length > 0 ? enrolledCourses : courses).slice(0, 4).map((course) => {
                  const isEnrolled = enrolledCourseIds.includes(course.id);
                  return (
                    <div
                      key={course.id}
                      className="rounded-xl border border-white/10 bg-[#1B1D29] p-3 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <p className="text-[10px] font-mono uppercase text-[#20B8C5]">{course.category}</p>
                        <h3 className="mt-1 text-xs font-semibold text-white line-clamp-2">
                          {language === 'bn' && course.titleBn ? course.titleBn : course.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-mono text-slate-400">
                          {course.price === 0 ? 'Free' : `৳${course.price.toLocaleString()}`}
                        </p>
                      </div>
                      <Link
                        to={isEnrolled ? '/dashboard/my-courses' : `/courses/${course.id}`}
                        className="w-full inline-flex items-center justify-center rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap"
                      >
                        {isEnrolled ? 'Resume' : 'Open'}
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Row 3: Recent Assessments & Enrollments Table */}
        <div className="rounded-2xl border border-white/10 bg-[#171821] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Recent Assessments &amp; Course Progress
            </h2>
            <Link to="/dashboard/results" className="text-xs text-[#A78BFA] hover:underline">
              Full Analytics
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-3 px-5 font-medium">ID</th>
                  <th className="py-3 px-4 font-medium">Assessment / Course</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Score</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {examResults.map((res, idx) => (
                  <tr key={res.id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-5 font-mono text-slate-400">{10901 + idx}</td>
                    <td className="py-3.5 px-4 font-medium text-white">{res.examTitle}</td>
                    <td className="py-3.5 px-4 text-slate-400">{res.date}</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#A78BFA]">
                      {res.score}/{res.totalMarks} ({res.accuracyPercent}%)
                    </td>
                    <td className="py-3.5 px-4 text-emerald-400 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Completed</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Link to="/dashboard/results" className="text-[#A78BFA] hover:underline font-medium">
                        Inspect
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. LIGHT DESKTOP DASHBOARD (lg+ & light) — Same-to-Same Picture 1     */}
      {/* ===================================================================== */}
      <div className="hidden lg:block dark:hidden space-y-6">
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Left 8 Columns */}
          <div className="col-span-8 space-y-6">
            {/* Row 1: 3 Pastel KPI Cards (Yellow, Blush Pink, Lavender) */}
            <div className="grid grid-cols-3 gap-4">
              {[
                {
                  title: 'Course Progress',
                  value: '75%',
                  delta: '▲ 12%',
                  sub: `${completedLessonIds.length} out of 64 lessons`,
                  bg: 'bg-[#FFF380] border-[#FDE047]',
                  to: '/dashboard/my-courses',
                  icon: BookOpen,
                },
                {
                  title: 'Attendance Rate',
                  value: '92%',
                  delta: `▲ ${studyStreakDays}d`,
                  sub: 'Based on daily target',
                  bg: 'bg-[#FFE4E6] border-[#FECDD3]',
                  to: '/dashboard/planner',
                  icon: Clock,
                },
                {
                  title: 'Assignments',
                  value: `${avgAccuracy}%`,
                  delta: '▲ 18%',
                  sub: `Across ${examResults.length} recent tasks`,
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
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-mono font-semibold text-emerald-600">
                        {card.delta}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-600 truncate">{card.sub}</span>
                      <Link
                        to={card.to}
                        className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-xs hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        See Details →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Row 2: Average Score Hatched Bar Chart + Assignment Completion Donut */}
            <div className="grid grid-cols-12 gap-5">
              <Card className="col-span-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">Average GPA / Score</h2>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#343841]" /> Past
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#FB7185]" /> Recent
                    </span>
                    <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-slate-700 font-medium">
                      December
                    </span>
                  </div>
                </div>
                <PairedHatchedBarChart data={barChartData} />
              </Card>

              <Card className="col-span-5 flex flex-col justify-between">
                <h2 className="text-sm font-semibold text-slate-900 text-center">Assignment Completion</h2>
                <SegmentDonutChart completedPct={43} pendingPct={32} overduePct={25} />
              </Card>
            </div>

            {/* Row 3: Activities Schedule */}
            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">Activities Schedule</h2>
                <Link
                  to="/dashboard/planner"
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Today
                </Link>
              </div>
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
                      <span>{task.completed ? 'Done' : 'In progress'}</span>
                    </span>
                    <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                      {task.durationMinutes} min
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right 4 Columns: Blush Pink Calendar Strip + Current Assignment + Upcoming Events */}
          <div className="col-span-4 space-y-6">
            <Card className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">Current Assignment</h2>
                <Link
                  to="/dashboard/planner"
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  All Task
                </Link>
              </div>

              {/* 6-Day Blush-Pink Circular Calendar Strip with Solid Black Active Pill */}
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

              <div className="divide-y divide-slate-100">
                {[
                  { time: '08:24 AM', title: 'Rotational Dynamics Set', subject: 'Physics · ENG-26', color: 'text-rose-500', to: '/dashboard/my-courses' },
                  { time: '09:15 AM', title: 'SN1 vs SN2 Reaction Drill', subject: 'Chemistry · Quiz', color: 'text-emerald-600', to: '/dashboard/exams' },
                  { time: '10:30 AM', title: 'Definite Integration Practice', subject: 'Mathematics', color: 'text-[#6D28D9]', to: '/dashboard/planner' },
                ].map((item) => (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="py-3 flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-slate-400">{item.time}</p>
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-[#176B9A] truncate">
                        {item.title}
                      </p>
                      <p className={`text-[11px] font-medium ${item.color}`}>{item.subject}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 shrink-0" />
                  </Link>
                ))}
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">Upcoming Events</h2>
                <Link
                  to="/dashboard/live-classes"
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  All Event
                </Link>
              </div>

              <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{EXAMS[0].title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">Dec 10, 2026</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#111827] text-white px-2 py-0.5 text-[10px] font-mono shrink-0">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> 4.9
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-medium text-emerald-600">+1,420 Students</span>
                  <AvatarGroup items={INSTRUCTORS.slice(0, 3).map((i) => ({ name: i.name, src: i.avatarUrl }))} />
                </div>
              </div>

              <Link
                to="/courses"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111827] hover:bg-slate-800 text-white py-2.5 text-xs font-semibold transition-colors"
              >
                <span>Explore All Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
