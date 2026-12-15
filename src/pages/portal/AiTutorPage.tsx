import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  BookOpenCheck,
  Check,
  Copy,
  Flag,
  Languages,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Square,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEMO_EXAM_QUESTIONS } from '../../data/demoData';
import { SegmentedTabs, renderBrandText } from '../../components/ui/Primitives';

type AiMode = 'tutor' | 'mcq' | 'quiz' | 'oral';
type ResponseLang = 'auto' | 'en' | 'bn';

interface TutorRequestPayload {
  displayStudentText: string;
  message?: string;
  activeMode: AiMode;
  responseLang: ResponseLang;
  subject: string;
  mcq?: {
    question: string;
    options: string[];
    selectedOption?: string;
    correctOption?: string;
  };
  historySnapshot?: { sender: 'student' | 'ai'; text: string }[];
}

interface ChatMessage {
  id: string;
  sender: 'student' | 'ai';
  text: string;
  isError?: boolean;
  debugDetails?: string;
  retryPayload?: TutorRequestPayload;
}

const FRIENDLY_BUSY_ERROR_MSG =
  'The AI is busy right now, please try again in a moment.\nএআই এই মুহূর্তে ব্যস্ত রয়েছে, অনুগ্রহ করে একটু পর আবার চেষ্টা করুন।';

function formatFriendlyTutorError(rawMessage: string, status?: number): string {
  const lower = rawMessage.toLowerCase();
  if (
    status === 503 ||
    status === 502 ||
    status === 504 ||
    status === 429 ||
    lower.includes('503') ||
    lower.includes('overloaded') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    rawMessage.trim().startsWith('{') ||
    rawMessage.trim().startsWith('[')
  ) {
    return FRIENDLY_BUSY_ERROR_MSG;
  }
  return rawMessage || FRIENDLY_BUSY_ERROR_MSG;
}

const SUBJECT_OPTIONS = [
  { value: 'all', labelEn: 'All Subjects', labelBn: 'সকল বিষয়' },
  { value: 'Physics', labelEn: 'Physics', labelBn: 'পদার্থবিজ্ঞান' },
  { value: 'Chemistry', labelEn: 'Chemistry', labelBn: 'রসায়ন' },
  { value: 'Biology', labelEn: 'Biology', labelBn: 'জীববিজ্ঞান' },
  { value: 'Higher Math', labelEn: 'Higher Math', labelBn: 'উচ্চতর গণিত' },
  { value: 'English & GK', labelEn: 'English & GK', labelBn: 'ইংরেজি ও সাধারণ জ্ঞান' },
];

export function AiTutorPage() {
  const { language, user, pushToast } = useApp();
  const location = useLocation();
  const navState = (location.state as { prefillPrompt?: string; initialMode?: AiMode; initialSubject?: string } | null) ?? null;

  const [mode, setMode] = useState<AiMode>(() => navState?.initialMode ?? 'tutor');
  const [responseLang, setResponseLang] = useState<ResponseLang>(() => (language === 'bn' ? 'bn' : 'auto'));
  const [subject, setSubject] = useState<string>(() => navState?.initialSubject ?? 'all');
  const [prompt, setPrompt] = useState(() => navState?.prefillPrompt ?? '');

  // Structured MCQ Explainer fields
  const [mcqQuestion, setMcqQuestion] = useState(DEMO_EXAM_QUESTIONS[0].prompt);
  const [mcqOptions, setMcqOptions] = useState<string[]>(DEMO_EXAM_QUESTIONS[0].options);
  const [mcqSelected, setMcqSelected] = useState<string>('');
  const [mcqCorrect, setMcqCorrect] = useState<string>(
    `${String.fromCharCode(65 + DEMO_EXAM_QUESTIONS[0].correctIndex)}) ${
      DEMO_EXAM_QUESTIONS[0].options[DEMO_EXAM_QUESTIONS[0].correctIndex]
    }`
  );

  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const buildWelcomeMessage = (lang: typeof language): ChatMessage => ({
    id: 'msg_welcome',
    sender: 'ai',
    text:
      lang === 'bn'
        ? 'আসসালামু আলাইকুম! আমি Aspire Scholar AI Tutor। পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান বা উচ্চতর গণিতের যেকোনো কনসেপ্ট প্রশ্ন করুন কিংবা MCQ Explainer মোডে যেকোনো প্রশ্নের অপশন-ভিত্তিক ব্যাখ্যা নিন।'
        : 'Welcome to the Aspire Scholar AI Tutor. Ask any Physics, Chemistry, Biology, or Higher Math question in English or বাংলা, or switch to MCQ Explainer for step-by-step option breakdowns.',
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildWelcomeMessage(language)]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const samplePrompts =
    mode === 'quiz'
      ? [
          'Generate 1 BUET-level Rotational Dynamics MCQ in English',
          'মেডিকেল ভর্তি মানের মানব রক্ত সংবহন থেকে ১টি MCQ দিন',
          'DU Ka standard Organic Chemistry SN1/SN2 MCQ',
        ]
      : mode === 'oral'
      ? [
          'Torque is τ = r × F and it causes angular acceleration α = τ/I.',
          'প্লাজমা মেমব্রেন ফসফোলিপিড দ্বিস্তর ও প্রোটিন দিয়ে গঠিত যা সিলেক্টিভ পারমিয়েবিলিটি নিয়ন্ত্রণ করে।',
        ]
      : [
          'Explain why a solid sphere rolls faster than a hollow cylinder down an incline',
          'SN1 vs SN2 reaction rate comparison for Medical & DU admission',
          'প্লাজমা মেমব্রেনের ফ্লুইড মোজাইক মডেল সংক্ষেপে বুঝিয়ে দিন',
        ];

  const loadSampleMcq = (idx: number) => {
    const q = DEMO_EXAM_QUESTIONS[idx];
    if (!q) return;
    setMcqQuestion(q.prompt);
    setMcqOptions([...q.options]);
    setMcqSelected('');
    setMcqCorrect(`${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`);
    setSubject(q.subjectEn);
  };

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const resetChat = () => {
    stopGeneration();
    setMessages([buildWelcomeMessage(language)]);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      pushToast('Unable to copy text in this browser context', 'warning');
    }
  };

  const sendToBackend = async (
    payload: {
      displayStudentText: string;
      message?: string;
      activeMode: AiMode;
      responseLang?: ResponseLang;
      subject?: string;
      mcq?: {
        question: string;
        options: string[];
        selectedOption?: string;
        correctOption?: string;
      };
      historySnapshot?: { sender: 'student' | 'ai'; text: string }[];
    },
    retryTargetAiId?: string
  ) => {
    if (isStreaming) return;

    const effectiveLang = payload.responseLang ?? responseLang;
    const effectiveSubject = payload.subject ?? subject;
    const historySnapshot =
      payload.historySnapshot ??
      messages
        .filter((m) => !m.isError && m.id !== 'msg_welcome' && m.text.trim().length > 0)
        .slice(-8)
        .map((m) => ({ sender: m.sender, text: m.text }));

    const savedRetryPayload: TutorRequestPayload = {
      displayStudentText: payload.displayStudentText,
      message: payload.message,
      activeMode: payload.activeMode,
      responseLang: effectiveLang,
      subject: effectiveSubject,
      mcq: payload.mcq,
      historySnapshot,
    };

    const aiMsgId = retryTargetAiId ?? `a_${Date.now() + 1}`;

    if (retryTargetAiId) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === retryTargetAiId
            ? { ...m, text: '', isError: false, retryPayload: savedRetryPayload }
            : m
        )
      );
    } else {
      const studentMsg: ChatMessage = {
        id: `u_${Date.now()}`,
        sender: 'student',
        text: payload.displayStudentText,
      };
      const placeholderAiMsg: ChatMessage = {
        id: aiMsgId,
        sender: 'ai',
        text: '',
        retryPayload: savedRetryPayload,
      };
      setMessages((prev) => [...prev, studentMsg, placeholderAiMsg]);
    }

    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    let lastHttpStatus: number | undefined;
    let lastDebugDetails: string | undefined;

    try {
      const response = await fetch('/api/ai/tutor/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: payload.message ?? payload.displayStudentText,
          mode: payload.activeMode,
          language: effectiveLang,
          subject: effectiveSubject,
          track: user?.targetTrack ?? 'engineering',
          history: historySnapshot,
          mcq: payload.mcq,
        }),
      });

      lastHttpStatus = response.status;

      if (!response.ok) {
        let errorMsg = `Request failed (${response.status})`;
        let rawBodyText = '';
        try {
          rawBodyText = await response.text();
          const errJson = JSON.parse(rawBodyText) as { error?: string; details?: string };
          if (errJson?.error) errorMsg = errJson.error;
          lastDebugDetails = errJson?.details || `HTTP ${response.status}: ${rawBodyText || errorMsg}`;
        } catch {
          lastDebugDetails = `HTTP ${response.status}: ${rawBodyText || errorMsg}`;
        }
        throw new Error(formatFriendlyTutorError(errorMsg, response.status));
      }

      if (!response.body) {
        lastDebugDetails = 'Streaming response body unavailable.';
        throw new Error(FRIENDLY_BUSY_ERROR_MSG);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          const parsed = JSON.parse(jsonStr) as {
            delta?: string;
            done?: boolean;
            error?: string;
            details?: string;
          };
          if (parsed.error) {
            if (parsed.details) lastDebugDetails = parsed.details;
            throw new Error(formatFriendlyTutorError(parsed.error));
          }
          if (parsed.delta) {
            accumulated += parsed.delta;
            setMessages((prev) =>
              prev.map((m) => (m.id === aiMsgId ? { ...m, text: accumulated } : m))
            );
          }
        }
      }

      if (!accumulated.trim()) {
        lastDebugDetails = lastDebugDetails || 'Empty response stream returned.';
        throw new Error(FRIENDLY_BUSY_ERROR_MSG);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMsgId
              ? {
                  ...m,
                  text: m.text.trim() ? `${m.text}\n\n[Generation stopped]` : '[Generation stopped]',
                  isError: true,
                  retryPayload: savedRetryPayload,
                }
              : m
          )
        );
      } else {
        const rawMsg = err instanceof Error ? err.message : FRIENDLY_BUSY_ERROR_MSG;
        const friendlyMsg = formatFriendlyTutorError(rawMsg, lastHttpStatus);
        const debugDetails = lastDebugDetails || `Status: ${lastHttpStatus ?? 'network'} | Error: ${rawMsg}`;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMsgId
              ? {
                  ...m,
                  text: friendlyMsg,
                  isError: true,
                  debugDetails,
                  retryPayload: savedRetryPayload,
                }
              : m
          )
        );
        pushToast(
          language === 'bn'
            ? 'এআই এই মুহূর্তে ব্যস্ত রয়েছে, আবার চেষ্টা করুন।'
            : 'The AI is busy right now, please try again.',
          'warning'
        );
      }
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
    }
  };

  const handleRetry = (aiMsgId: string, retryPayload: TutorRequestPayload) => {
    void sendToBackend(retryPayload, aiMsgId);
  };

  const handleSendChat = (textToSend?: string) => {
    const clean = (textToSend ?? prompt).trim();
    if (!clean || isStreaming) return;
    if (!textToSend) setPrompt('');
    void sendToBackend({
      displayStudentText: clean,
      message: clean,
      activeMode: mode,
    });
  };

  const handleExplainMcq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mcqQuestion.trim() || isStreaming) return;
    const cleanOpts = mcqOptions.map((o) => o.trim()).filter(Boolean);
    const formattedSummary = [
      `Explain MCQ: ${mcqQuestion.trim()}`,
      ...cleanOpts.map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt}`),
      mcqSelected.trim() ? `My choice: ${mcqSelected.trim()}` : '',
      mcqCorrect.trim() ? `Key: ${mcqCorrect.trim()}` : '',
      prompt.trim() ? `Note: ${prompt.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const extraNote = prompt.trim();
    setPrompt('');

    void sendToBackend({
      displayStudentText: formattedSummary,
      message: extraNote,
      activeMode: 'mcq',
      mcq: {
        question: mcqQuestion.trim(),
        options: cleanOpts,
        selectedOption: mcqSelected.trim() || undefined,
        correctOption: mcqCorrect.trim() || undefined,
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#8A68E8]" />
            <span>AI Learning Assistant</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Real-time bilingual academic Q&amp;A, step-by-step MCQ explanations, quiz generation, and viva checks.
          </p>
        </div>

        <SegmentedTabs<AiMode>
          ariaLabel="AI Assistant mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'tutor', label: 'AI Tutor' },
            { value: 'mcq', label: 'MCQ Explainer' },
            { value: 'quiz', label: 'Quiz Builder' },
            { value: 'oral', label: 'Oral Exam' },
          ]}
        />
      </div>

      {/* Context Controls Strip */}
      <div className="rounded-xl border border-[#8A68E8]/30 bg-[#8A68E8]/5 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4 text-[#8A68E8]" />
            <select
              aria-label="Subject focus"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {language === 'bn' ? opt.labelBn : opt.labelEn}
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex items-center gap-2">
            <Languages className="w-4 h-4 text-[#20B8C5]" />
            <select
              aria-label="AI response language"
              value={responseLang}
              onChange={(e) => setResponseLang(e.target.value as ResponseLang)}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="auto">Auto (Match Prompt EN/বাংলা)</option>
              <option value="en">English Explanation</option>
              <option value="bn">বাংলা ব্যাখ্যা (Bangla)</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={resetChat}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>New Session</span>
        </button>
      </div>

      {/* Main Split / Chat Stage */}
      <div className={`grid grid-cols-1 ${mode === 'mcq' ? 'lg:grid-cols-12' : ''} gap-5 items-start`}>
        {mode === 'mcq' && (
          <form
            onSubmit={handleExplainMcq}
            className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                MCQ Question &amp; Options
              </h2>
              <div className="flex items-center gap-1.5">
                {DEMO_EXAM_QUESTIONS.slice(0, 3).map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => loadSampleMcq(idx)}
                    className="rounded-md border border-slate-200 dark:border-white/10 px-2 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
                  >
                    Sample {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Question Stem (EN or বাংলা)
              </label>
              <textarea
                rows={3}
                required
                value={mcqQuestion}
                onChange={(e) => setMcqQuestion(e.target.value)}
                placeholder="Paste any Physics, Chemistry, Biology, or Math MCQ..."
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8A68E8]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Options A – D
              </label>
              {mcqOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-6 h-7 rounded-md bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-white/10 text-[11px] font-mono font-semibold flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const next = [...mcqOptions];
                      next[idx] = e.target.value;
                      setMcqOptions(next);
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8A68E8]"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Your Attempt (Optional)
                </label>
                <input
                  type="text"
                  value={mcqSelected}
                  onChange={(e) => setMcqSelected(e.target.value)}
                  placeholder="e.g., Option A"
                  className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Answer Key (Optional)
                </label>
                <input
                  type="text"
                  value={mcqCorrect}
                  onChange={(e) => setMcqCorrect(e.target.value)}
                  placeholder="Leave blank to solve"
                  className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isStreaming || !mcqQuestion.trim()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#6D48D7] hover:bg-[#5b38c2] disabled:opacity-50 text-white py-2.5 text-xs font-semibold cursor-pointer"
            >
              {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{isStreaming ? 'Explaining...' : 'Explain MCQ Step-by-Step'}</span>
            </button>
          </form>
        )}

        <div
          className={`${
            mode === 'mcq' ? 'lg:col-span-7' : ''
          } rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] flex flex-col h-[560px]`}
        >
          {/* Chat Thread */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'student' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-2xl rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                    m.sender === 'student'
                      ? 'bg-[#176B9A] text-white'
                      : m.isError
                      ? 'bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300'
                      : 'bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {m.isError && (
                    <div className="flex items-center gap-1.5 text-xs font-semibold mb-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'এআই সেবা ব্যস্ত / ত্রুটি' : 'AI Service Busy'}</span>
                    </div>
                  )}
                  {m.text ? renderBrandText(m.text) : isStreaming ? 'Thinking...' : ''}
                </div>

                {m.sender === 'ai' && m.isError && m.retryPayload && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isStreaming}
                      onClick={() => handleRetry(m.id, m.retryPayload!)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 disabled:opacity-50 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'আবার চেষ্টা করুন (Retry)' : 'Retry'}</span>
                    </button>
                  </div>
                )}

                {m.sender === 'ai' && m.text && !m.isError && m.id !== 'msg_welcome' && (
                  <div className="mt-1.5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void handleCopy(m.id, m.text)}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {copiedId === m.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === m.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => pushToast('Feedback logged for academic quality review', 'info')}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <Flag className="w-3 h-3" />
                      <span>Report issue</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Prompt Suggestions + Input */}
          <div className="border-t border-slate-200 dark:border-white/10 p-4 space-y-3">
            {mode !== 'mcq' && (
              <div className="flex flex-wrap gap-2">
                {samplePrompts.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => handleSendChat(sp)}
                    className="text-xs rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 disabled:opacity-50 cursor-pointer truncate max-w-full"
                  >
                    {sp}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={
                  mode === 'mcq'
                    ? 'Ask a follow-up about this MCQ in English or বাংলা...'
                    : 'Ask in English or বাংলা (e.g., গাউসের সূত্র উদাহরণসহ বুঝিয়ে দিন)...'
                }
                className="flex-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1120] px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8A68E8]"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopGeneration}
                  className="inline-flex items-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!prompt.trim()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6D48D7] hover:bg-[#5b38c2] disabled:opacity-50 text-white px-4 py-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Ask AI</span>
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
