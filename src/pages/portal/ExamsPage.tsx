import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Flag, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEMO_EXAM_QUESTIONS, EXAMS } from '../../data/demoData';

export function ExamsPage() {
  const { language, recordDemoExamResult, pushToast } = useApp();
  const navigate = useNavigate();

  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(600);

  useEffect(() => {
    if (!activeExamId) return;
    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExamId, secondsLeft]);

  const startDemoExam = (examId: string) => {
    setActiveExamId(examId);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(600);
    pushToast('Demo timed assessment started (10 min · -0.25 negative marking)', 'info');
  };

  const handleSubmitExam = () => {
    const exam = EXAMS.find((e) => e.id === activeExamId) ?? EXAMS[0];
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    DEMO_EXAM_QUESTIONS.forEach((q) => {
      const picked = answers[q.id];
      if (picked === undefined) {
        skipped += 1;
      } else if (picked === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const rawScore = Number((correct - wrong * 0.25).toFixed(2));
    const answered = correct + wrong;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    recordDemoExamResult({
      id: `res_${Date.now()}`,
      examId: exam.id,
      examTitle: `${exam.title} (Demo Run)`,
      date: 'Just Now',
      score: rawScore,
      totalMarks: DEMO_EXAM_QUESTIONS.length,
      correctCount: correct,
      wrongCount: wrong,
      skippedCount: skipped,
      accuracyPercent: accuracy,
      timeSpentMinutes: Math.max(1, Math.round((600 - secondsLeft) / 60)),
      rank: Math.max(1, Math.round(120 - rawScore * 18)),
      totalParticipants: 1420,
      percentile: Math.min(99.5, Math.max(45, accuracy)),
      subjectBreakdown: [
        { subjectEn: 'Physics', subjectBn: 'পদার্থবিজ্ঞান', accuracy, score: rawScore, maxScore: 5 },
      ],
    });

    setActiveExamId(null);
    navigate('/dashboard/results');
  };

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (activeExamId) {
    const question = DEMO_EXAM_QUESTIONS[currentIdx];
    const selectedOption = answers[question.id];

    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Demo Examination Runner · -0.25 Negative Marking
            </p>
            <h1 className="text-base font-semibold text-slate-900 dark:text-white">
              Question {currentIdx + 1} of {DEMO_EXAM_QUESTIONS.length}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3.5 py-2 font-mono text-sm font-semibold tabular-nums text-[#176B9A] dark:text-[#20B8C5]">
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <button
              type="button"
              onClick={handleSubmitExam}
              className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Submit Exam
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-6 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#176B9A] dark:text-[#20B8C5]">
                {language === 'bn' ? question.subjectBn : question.subjectEn} · {question.chapter}
              </span>
              <button
                type="button"
                onClick={() => setFlagged((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}
                className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
                  flagged[question.id] ? 'text-amber-500' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flagged[question.id] ? 'Marked for Review' : 'Mark for Review'}</span>
              </button>
            </div>

            <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">
              {question.prompt}
            </p>

            <div className="space-y-2.5">
              {question.options.map((opt, idx) => {
                const isPicked = selectedOption === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: idx }))}
                    className={`w-full text-left rounded-xl border px-4 py-3.5 text-sm transition-colors flex items-center gap-3 cursor-pointer ${
                      isPicked
                        ? 'border-[#176B9A] dark:border-[#20B8C5] bg-[#176B9A]/10 dark:bg-[#20B8C5]/10 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/[0.02] text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-md border border-slate-300 dark:border-white/20 flex items-center justify-center text-xs font-mono shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2 text-xs font-medium disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  currentIdx < DEMO_EXAM_QUESTIONS.length - 1
                    ? setCurrentIdx((i) => i + 1)
                    : handleSubmitExam()
                }
                className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                {currentIdx < DEMO_EXAM_QUESTIONS.length - 1 ? 'Next Question' : 'Finish & Grade'}
              </button>
            </div>
          </div>

          {/* Question Palette */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Question Palette</h2>
            <div className="grid grid-cols-5 gap-2">
              {DEMO_EXAM_QUESTIONS.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isFlag = flagged[q.id];
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#20B8C5] ring-2 ring-[#20B8C5]/40'
                        : 'border-slate-200 dark:border-white/10'
                    } ${
                      isFlag
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                        : isAnswered
                        ? 'bg-[#176B9A] text-white'
                        : 'bg-slate-50 dark:bg-[#0B1120] text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Security note: In Phase 6 production, answer keys remain strictly server-side and are never transmitted prior to submission.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Examination & Question Bank</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Chapter-wise screenings, grand model tests, and timed admission practice.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-4 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
        <ShieldAlert className="w-4 h-4 text-[#176B9A] dark:text-[#20B8C5] shrink-0 mt-0.5" />
        <span>
          Phase 1 Demo Mode: Clicking &ldquo;Start Demo Test&rdquo; opens a 5-question interactive MCQ runner with live timer, review flags, and negative-marking preview.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {EXAMS.map((exam) => (
          <div
            key={exam.id}
            className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">{exam.category}</span>
                <span
                  className={`font-semibold ${
                    exam.status === 'live'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : exam.status === 'upcoming'
                      ? 'text-[#176B9A] dark:text-[#20B8C5]'
                      : 'text-slate-500'
                  }`}
                >
                  {exam.status === 'live' ? 'Live Now' : exam.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                </span>
              </div>
              <h2 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">{exam.title}</h2>
              <p className="mt-2 text-xs text-slate-500 tabular-nums">
                {exam.questionCount} MCQs · {exam.durationMinutes} min · -{exam.negativeMarkPerWrong} wrong
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{exam.scheduledAt}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10">
              <button
                type="button"
                onClick={() => startDemoExam(exam.id)}
                className="w-full rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white py-2 text-xs font-semibold transition-colors cursor-pointer"
              >
                {exam.status === 'completed' ? 'Retake Demo Test' : 'Start Demo Test'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
