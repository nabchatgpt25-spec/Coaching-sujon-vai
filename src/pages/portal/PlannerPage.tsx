import React, { useState } from 'react';
import { CheckCircle2, Plus, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MISTAKE_NOTEBOOK_ITEMS } from '../../data/demoData';

export function PlannerPage() {
  const { language, studyTasks, toggleStudyTask, addStudyTask, pushToast } = useApp();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState<'Physics' | 'Chemistry' | 'Higher Math' | 'Biology'>('Physics');
  const [duration, setDuration] = useState(45);
  const [mistakes, setMistakes] = useState(MISTAKE_NOTEBOOK_ITEMS);

  const subjectBnMap: Record<typeof subject, string> = {
    Physics: 'পদার্থবিজ্ঞান',
    Chemistry: 'রসায়ন',
    'Higher Math': 'উচ্চতর গণিত',
    Biology: 'জীববিজ্ঞান',
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addStudyTask(title.trim(), subject, subjectBnMap[subject], duration);
    setTitle('');
  };

  const toggleMastered = (id: string) => {
    setMistakes((prev) =>
      prev.map((m) => (m.id === id ? { ...m, mastered: !m.mastered } : m))
    );
    pushToast('Spaced repetition status updated', 'success');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Smart Study Planner & Mistake Notebook
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Daily revision tasks paired with spaced repetition from incorrect exam responses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Daily Planner */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-6 space-y-5">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Study Tasks</h2>

          <form onSubmit={handleCreateTask} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add chapter revision or problem set..."
              className="sm:col-span-6 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5]"
            />
            <select
              aria-label="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value as typeof subject)}
              className="sm:col-span-3 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Higher Math">Higher Math</option>
              <option value="Biology">Biology</option>
            </select>
            <button
              type="submit"
              onClick={() => {
                if (!duration) setDuration(45);
              }}
              className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-3 py-2 text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Task</span>
            </button>
          </form>

          <div className="space-y-2.5">
            {studyTasks.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                {language === 'bn'
                  ? 'কোনো স্টাডি টাস্ক নেই। উপরের ফর্ম থেকে নতুন টাস্ক যোগ করুন।'
                  : 'No study tasks yet. Add your first task above.'}
              </p>
            ) : (
              studyTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleStudyTask(task.id)}
                  className="w-full text-left flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-3.5 hover:bg-slate-50 dark:hover:bg-white/[0.02] cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        task.completed ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                    <div>
                      <p
                        className={`text-sm font-medium ${
                          task.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 tabular-nums">
                        {language === 'bn' ? task.subjectBn : task.subjectEn} · {task.dueLabel} · {task.durationMinutes} min
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Mistake Notebook & Spaced Repetition */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Spaced Repetition Queue
            </h2>
            <RotateCcw className="w-4 h-4 text-[#8A68E8]" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Missed questions collected automatically for timed re-testing.
          </p>

          <div className="space-y-3">
            {mistakes.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0B1120] p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#176B9A] dark:text-[#20B8C5]">
                    {language === 'bn' ? item.subjectBn : item.subjectEn} · {item.topic}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {item.wrongAttempts}x missed
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200">{item.questionSnippet}</p>
                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{item.nextRevisionLabel}</span>
                  <button
                    type="button"
                    onClick={() => toggleMastered(item.id)}
                    className={`font-semibold cursor-pointer ${
                      item.mastered ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#176B9A] dark:text-[#20B8C5]'
                    }`}
                  >
                    {item.mastered ? 'Mastered' : 'Mark Mastered'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
