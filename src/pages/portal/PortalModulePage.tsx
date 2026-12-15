import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Bell, BookOpen, CheckCircle2, LifeBuoy, Network, Trophy, Video } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MISTAKE_NOTEBOOK_ITEMS, STUDY_ROOMS } from '../../data/demoData';
import { Badge, Card, NotificationItem, PrimaryButton, SectionHeader, StatCard } from '../../components/ui';

export type ModuleKind =
  | 'live-classes'
  | 'question-bank'
  | 'mistakes'
  | 'revision'
  | 'ai-assistant'
  | 'knowledge-graph'
  | 'leaderboard'
  | 'study-rooms'
  | 'achievements'
  | 'notifications'
  | 'support';

const MODULE_META: Record<
  ModuleKind,
  { title: string; subtitle: string; phaseLabel: string; ctaLabel?: string; ctaTo?: string }
> = {
  'live-classes': {
    title: 'Live Interactive Classes',
    subtitle: 'Scheduled faculty lectures, doubt clinics, and real-time class participation.',
    phaseLabel: 'Phase 5 Video & Live Engine Preview',
    ctaLabel: 'Open My Courses',
    ctaTo: '/dashboard/my-courses',
  },
  'question-bank': {
    title: 'Admission Question Bank',
    subtitle: 'Filterable archive of BUET, Medical, DU Ka, and HSC board questions by chapter.',
    phaseLabel: 'Phase 6 Question Bank Preview',
    ctaLabel: 'Launch Timed Exam',
    ctaTo: '/dashboard/exams',
  },
  mistakes: {
    title: 'Personal Mistake Notebook',
    subtitle: 'Automatically collected incorrect exam responses organized for rapid recovery.',
    phaseLabel: 'Phase 9 Productivity Preview',
    ctaLabel: 'Open Study Planner',
    ctaTo: '/dashboard/planner',
  },
  revision: {
    title: 'Spaced Repetition Revision Center',
    subtitle: 'Adaptive flash-drills scheduled at optimal memory retention intervals.',
    phaseLabel: 'Phase 9 Spaced Repetition Preview',
    ctaLabel: 'Review Mistakes',
    ctaTo: '/dashboard/planner',
  },
  'ai-assistant': {
    title: 'AI Study Assistant',
    subtitle: 'Real-time bilingual concept Q&A, MCQ explanations, and guided viva practice.',
    phaseLabel: 'Live Gemini AI Service Connected',
    ctaLabel: 'Open AI Tutor Chat',
    ctaTo: '/dashboard/ai-tutor',
  },
  'knowledge-graph': {
    title: 'Subject Knowledge Graph',
    subtitle: 'Prerequisite concept mapping across Physics, Chemistry, Biology, and Higher Math.',
    phaseLabel: 'Phase 9 Knowledge Graph Preview',
    ctaLabel: 'View Study Plan',
    ctaTo: '/dashboard/planner',
  },
  leaderboard: {
    title: 'Batch & Exam Leaderboards',
    subtitle: 'Healthy weekly and exam-specific rankings with opt-out privacy support.',
    phaseLabel: 'Phase 10 Gamification Preview',
    ctaLabel: 'Privacy Settings',
    ctaTo: '/dashboard/settings',
  },
  'study-rooms': {
    title: 'Virtual Study Rooms',
    subtitle: 'Join focused Pomodoro study rooms with peers preparing for the same track.',
    phaseLabel: 'Phase 10 Community Preview',
    ctaLabel: 'Open Community Feed',
    ctaTo: '/dashboard/community',
  },
  achievements: {
    title: 'Academic Achievements & Passport',
    subtitle: 'Verified study streaks, course completion milestones, and consistency awards.',
    phaseLabel: 'Phase 10 Academic Passport Preview',
    ctaLabel: 'Back to Overview',
    ctaTo: '/dashboard',
  },
  notifications: {
    title: 'Notification Archive',
    subtitle: 'Exam alerts, teacher announcements, assignment deadlines, and payment receipts.',
    phaseLabel: 'Phase 13 Notification System Preview',
    ctaLabel: 'Notification Preferences',
    ctaTo: '/dashboard/settings',
  },
  support: {
    title: 'Help & Support Center',
    subtitle: 'Submit academic or technical tickets and inspect common platform answers.',
    phaseLabel: 'Phase 13 Support Desk Preview',
    ctaLabel: 'Public FAQ',
    ctaTo: '/faq',
  },
};

export function PortalModulePage({ kind }: { kind: ModuleKind }) {
  const { language, user, pushToast } = useApp();
  const meta = MODULE_META[kind];
  const [ticketText, setTicketText] = useState('');

  return (
    <div className="space-y-6">
      <SectionHeader
        title={meta.title}
        subtitle={meta.subtitle}
        action={
          meta.ctaLabel && meta.ctaTo ? (
            <Link
              to={meta.ctaTo}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold whitespace-nowrap"
            >
              <span>{meta.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : undefined
        }
      />

      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] px-4 py-3 flex items-center justify-between gap-3 text-xs">
        <span className="text-slate-600 dark:text-slate-300">
          {meta.phaseLabel} — Interactive UI scaffold ready for backend wiring.
        </span>
        <Badge tone="cyan">Demo Preview</Badge>
      </div>

      {/* Contextual Rich Content Per Route */}
      {kind === 'mistakes' || kind === 'revision' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MISTAKE_NOTEBOOK_ITEMS.map((item) => (
            <Card key={item.id} className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#176B9A] dark:text-[#20B8C5]">
                  {language === 'bn' ? item.subjectBn : item.subjectEn}
                </span>
                <Badge tone={item.mastered ? 'emerald' : 'amber'}>
                  {item.mastered ? 'Mastered' : `${item.wrongAttempts}x missed`}
                </Badge>
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{item.topic}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">{item.questionSnippet}</p>
              <div className="flex items-center justify-between gap-2 pt-1">
                <p className="text-[11px] font-mono text-slate-500">{item.nextRevisionLabel}</p>
                <Link
                  to="/dashboard/ai-tutor"
                  state={{
                    initialMode: 'tutor',
                    initialSubject: item.subjectEn,
                    prefillPrompt: `Explain this concept and common exam traps: ${item.topic} — ${item.questionSnippet}`,
                  }}
                  className="text-[11px] font-semibold text-[#8A68E8] hover:underline"
                >
                  Ask AI Tutor →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : kind === 'leaderboard' ? (
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#20B8C5]" />
              <span>Engineering Weekly Batch Standings (Demo)</span>
            </h2>
            <span className="text-xs text-slate-500">Top 5 shown</span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/10 text-sm">
            {[
              { rank: 1, name: 'Arafat Hossain', batch: 'ENG-26-A1', pts: 3420, acc: '95%' },
              { rank: 2, name: 'Nusrat Jahan', batch: 'ENG-26-A1', pts: 3310, acc: '93%' },
              {
                rank: 3,
                name: user?.hidePublicRank ? 'Anonymous Candidate (You)' : `${user?.name ?? 'Student'} (You)`,
                batch: 'ENG-26-A1',
                pts: user?.learningPoints ?? 0,
                acc: '88%',
              },
              { rank: 4, name: 'Farhan Sadik', batch: 'ENG-26-A1', pts: 2710, acc: '86%' },
            ].map((row) => (
              <div key={row.rank} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 font-mono font-semibold text-[#176B9A] dark:text-[#20B8C5] tabular-nums">
                    #{row.rank}
                  </span>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{row.name}</p>
                    <p className="text-xs text-slate-500">{row.batch}</p>
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums text-xs">
                  <p className="font-semibold text-slate-900 dark:text-white">{row.pts} pts</p>
                  <p className="text-slate-500">{row.acc} accuracy</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : kind === 'study-rooms' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STUDY_ROOMS.map((room) => (
            <Card key={room.id} className="space-y-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{room.name}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">{room.goalSummary}</p>
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
                <span>{room.activeStudents} active</span>
                <span>{room.focusMinutesRemaining}m remaining</span>
              </div>
              <PrimaryButton
                size="sm"
                fullWidth
                onClick={() => pushToast(`Joined ${room.name} (Demo)`, 'info')}
              >
                Enter Focus Session
              </PrimaryButton>
            </Card>
          ))}
        </div>
      ) : kind === 'knowledge-graph' ? (
        <Card className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <Network className="w-4 h-4 text-[#8A68E8]" />
            <span>Prerequisite Pathway: Rotational Dynamics</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {[
              { step: '01. Prerequisite', title: 'Vectors & Cross Product', status: 'Mastered · 92%' },
              { step: '02. Core Chapter', title: 'Torque & Moment of Inertia', status: 'In Progress · 68%' },
              { step: '03. Next Unlock', title: 'Rigid Body Rolling & Collisions', status: 'Recommended Next' },
            ].map((node) => (
              <div
                key={node.step}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] p-4 space-y-1.5"
              >
                <p className="text-[11px] font-semibold text-[#176B9A] dark:text-[#20B8C5]">{node.step}</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{node.title}</p>
                <p className="text-slate-500">{node.status}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : kind === 'support' ? (
        <Card className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <LifeBuoy className="w-4 h-4 text-[#20B8C5]" />
            <span>Open a Support Ticket</span>
          </div>
          <textarea
            rows={3}
            value={ticketText}
            onChange={(e) => setTicketText(e.target.value)}
            placeholder="Describe a course access, exam timing, or technical issue..."
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] p-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
          />
          <PrimaryButton
            onClick={() => {
              if (!ticketText.trim()) return;
              setTicketText('');
              pushToast('Demo support ticket logged (Support API connects in Phase 13)', 'success');
            }}
          >
            Submit Support Request
          </PrimaryButton>
        </Card>
      ) : kind === 'notifications' ? (
        <div className="space-y-3 max-w-2xl">
          <NotificationItem
            title="Weekly Engineering Test 06 is Live"
            detail="Rotational Dynamics & Definite Integration closes Dec 10 at 11:59 PM."
            timeLabel="25m ago"
            unread
          />
          <NotificationItem
            title="Updated Formula Sheet Uploaded"
            detail="Md Ayub Ali Sujon added 18 annotated diagrams to Chapter 04."
            timeLabel="2h ago"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Scheduled Items" value="4" subtext="Active in your track" accentTone="cyan" />
          <StatCard label="Track Coverage" value="68%" subtext="On pace for 2026 target" accentTone="emerald" />
          <StatCard label="Module Status" value="Ready" subtext="UI scaffold active" accentTone="violet" />
        </div>
      )}

      {/* Quiet bottom helper icons */}
      <div className="flex items-center gap-4 text-xs text-slate-500 pt-2">
        <span className="inline-flex items-center gap-1.5">
          {kind === 'live-classes' ? <Video className="w-3.5 h-3.5" /> : kind === 'achievements' ? <Award className="w-3.5 h-3.5" /> : kind === 'notifications' ? <Bell className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
          <span>
            Preserves consistent <span className="text-[#F5B52E]">Aspire Scholar</span> layout &amp; navigation state
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Dark & Light responsive</span>
        </span>
      </div>
    </div>
  );
}
