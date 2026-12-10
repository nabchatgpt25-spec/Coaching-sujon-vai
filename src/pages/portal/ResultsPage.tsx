import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/ui/Primitives';

export function ResultsPage() {
  const { examResults, language } = useApp();
  const latest = examResults[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Results & Performance Analytics</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Subject-wise accuracy, batch rank, percentile, and time efficiency across attempts.
          </p>
        </div>
        <Link
          to="/dashboard/exams"
          className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
        >
          Take Another Demo Test
        </Link>
      </div>

      {latest && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Latest Exam Score"
              value={`${latest.score} / ${latest.totalMarks}`}
              subtext={latest.date}
              accentTone="cyan"
            />
            <StatCard
              label="Accuracy"
              value={`${latest.accuracyPercent}%`}
              subtext={`${latest.correctCount} correct · ${latest.wrongCount} wrong`}
              accentTone="emerald"
            />
            <StatCard
              label="Batch Merit Rank"
              value={`#${latest.rank}`}
              subtext={`Out of ${latest.totalParticipants.toLocaleString()} students`}
            />
            <StatCard
              label="Percentile"
              value={`${latest.percentile}%`}
              subtext={`Completed in ${latest.timeSpentMinutes} min`}
              accentTone="violet"
            />
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-6">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              Subject Breakdown — {latest.examTitle}
            </h2>
            <div className="space-y-4">
              {latest.subjectBreakdown.map((sub) => (
                <div key={sub.subjectEn} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? sub.subjectBn : sub.subjectEn}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      {sub.score} / {sub.maxScore} ({sub.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#20B8C5]"
                      style={{ width: `${sub.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Results History Table */}
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Evaluation History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 font-medium">Examination</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium text-right">Score</th>
                <th className="py-3 px-4 font-medium text-right">Accuracy</th>
                <th className="py-3 px-5 font-medium text-right">Rank</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {examResults.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 px-5 text-center text-xs text-slate-500">
                    {language === 'bn'
                      ? 'এখনো কোনো পরীক্ষার ফলাফল নেই।'
                      : 'No exam submissions recorded yet.'}
                  </td>
                </tr>
              ) : (
                examResults.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                    <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white">{row.examTitle}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-500">{row.date}</td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                      {row.score}/{row.totalMarks}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                      {row.accuracyPercent}%
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      #{row.rank}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
