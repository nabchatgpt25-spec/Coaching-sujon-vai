import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';
const RETRY_DELAYS_MS = [1000, 2000, 4000];
const BUSY_FRIENDLY_MESSAGE =
  'The AI is busy right now, please try again in a moment.\nএআই এই মুহূর্তে ব্যস্ত রয়েছে, অনুগ্রহ করে একটু পর আবার চেষ্টা করুন।';

type AiMode = 'tutor' | 'mcq' | 'quiz' | 'oral';
type ResponseLang = 'auto' | 'en' | 'bn';

interface HistoryTurn {
  sender: 'student' | 'ai';
  text: string;
}

interface TutorRequestBody {
  message?: string;
  mode?: AiMode;
  language?: ResponseLang;
  subject?: string;
  track?: string;
  history?: HistoryTurn[];
  mcq?: {
    question?: string;
    options?: string[];
    selectedOption?: string;
    correctOption?: string;
  };
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error(
      'Gemini API key is not configured. Please set GEMINI_API_KEY in the Settings > Secrets panel.'
    ) as Error & { status?: number };
    err.status = 500;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildSystemInstruction(params: {
  mode: AiMode;
  language: ResponseLang;
  subject: string;
  track: string;
}): string {
  const languageDirective =
    params.language === 'bn'
      ? 'Respond clearly in natural academic Bengali (বাংলা), keeping essential English technical terms or chemical/mathematical formulas in brackets where helpful for Bangladesh HSC & admission exams.'
      : params.language === 'en'
      ? 'Respond clearly in concise, rigorous academic English tailored for Bangladesh HSC, Medical, Engineering (BUET/CKRUET), and University (DU Ka/GST) admission students.'
      : 'Match the language of the student prompt: if the student writes in Bengali (বাংলা) or asks for Bangla, reply in natural academic Bengali (বাংলা); if they write in English, reply in academic English.';

  const trackContext = params.track
    ? `Student target track: ${params.track.toUpperCase()}.`
    : 'Student target track: Bangladesh HSC & Admission.';

  const subjectContext =
    params.subject && params.subject !== 'all'
      ? `Primary subject focus: ${params.subject}.`
      : 'Cover Physics, Chemistry, Biology, Higher Math, English, or GK accurately as relevant.';

  const modeDirective =
    params.mode === 'mcq'
      ? [
          'Mode: MCQ Explainer.',
          'Provide a structured, crystal-clear MCQ explanation:',
          '1. Correct Answer & Core Formula/Concept (1–2 lines).',
          '2. Step-by-step Solution / Derivation.',
          '3. Option-by-Option Breakdown explaining why the correct choice holds and why each distractor option is incorrect.',
          '4. Exam Trap / Quick Shortcut tip for timed admission exams.',
        ].join('\n')
      : params.mode === 'quiz'
      ? [
          'Mode: Practice Quiz Builder.',
          'Generate 1 high-yield admission-standard MCQ (with options A, B, C, D) on the requested topic, followed by a clearly separated "Answer & Explanation" section including common mistake traps.',
        ].join('\n')
      : params.mode === 'oral'
      ? [
          'Mode: Viva / Oral Concept Check.',
          'Evaluate the student explanation concisely across Conceptual Accuracy, Missing Key Link/Formula, and Score out of 10, then ask one targeted follow-up viva question.',
        ].join('\n')
      : [
          'Mode: Academic AI Tutor.',
          'Break down concepts clearly with intuition first, then exact equations/mechanisms, worked numerical or textbook reference points (e.g., NCTB / BUET / Medical admission context), and a brief summary takeaway.',
        ].join('\n');

  return [
    'You are the Aspire Scholar AI Tutor, an academic assistant for students in Bangladesh preparing for HSC, Medical, Engineering, and University admission examinations.',
    trackContext,
    subjectContext,
    languageDirective,
    modeDirective,
    'Keep formatting clean using short headings, bullet points, and readable plain-text math notation (like x², √, ∫, →, Δ). Never fabricate citations or external URLs. Keep responses focused and under ~450 words unless a multi-part derivation requires slightly more.',
  ].join('\n\n');
}

function formatUserPrompt(body: TutorRequestBody): string {
  const mode = body.mode ?? 'tutor';
  if (mode === 'mcq' && body.mcq && body.mcq.question?.trim()) {
    const opts = (body.mcq.options ?? [])
      .map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt.trim()}`)
      .filter((line) => line.length > 3);
    const parts = [
      `Please explain this MCQ carefully:`,
      `Question: ${body.mcq.question.trim()}`,
      opts.length > 0 ? `Options:\n${opts.join('\n')}` : '',
      body.mcq.selectedOption?.trim() ? `Student selected: ${body.mcq.selectedOption.trim()}` : '',
      body.mcq.correctOption?.trim() ? `Marked correct option: ${body.mcq.correctOption.trim()}` : '',
      body.message?.trim() ? `Additional student question: ${body.message.trim()}` : '',
    ].filter(Boolean);
    return parts.join('\n\n');
  }
  return (body.message ?? '').trim();
}

function extractStatusAndMessage(err: unknown): { status: number | undefined; message: string } {
  const message = err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  const status =
    typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status?: unknown }).status === 'number'
      ? (err as { status: number }).status
      : undefined;
  return { status, message };
}

function isOverloadedOrTransientError(err: unknown): boolean {
  const { status, message } = extractStatusAndMessage(err);
  const lower = message.toLowerCase();
  return (
    status === 503 ||
    status === 502 ||
    status === 504 ||
    lower.includes('503') ||
    lower.includes('overloaded') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('econnreset') ||
    lower.includes('etimedout') ||
    lower.includes('socket hang up')
  );
}

function mapGeminiError(err: unknown): { status: number; code?: string; message: string } {
  const { status: statusFromErr, message: raw } = extractStatusAndMessage(err);

  if (raw.includes('MISSING_API_KEY') || raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 500,
      code: 'MISSING_API_KEY',
      message: 'Gemini API key is not set. Please configure GEMINI_API_KEY in the Settings > Secrets panel.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || statusFromErr === 403 || statusFromErr === 400) {
    return {
      status: statusFromErr === 403 ? 403 : 400,
      code: 'AUTH_ERROR',
      message: 'Gemini API authorization failed. Please verify your API key in the Settings > Secrets panel.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || statusFromErr === 429) {
    return {
      status: 429,
      code: 'RATE_LIMIT',
      message: BUSY_FRIENDLY_MESSAGE,
    };
  }
  if (isOverloadedOrTransientError(err)) {
    return {
      status: 503,
      code: 'MODEL_OVERLOADED',
      message: BUSY_FRIENDLY_MESSAGE,
    };
  }
  if (raw.trim().startsWith('{') || raw.trim().startsWith('[')) {
    return {
      status: statusFromErr && statusFromErr >= 400 && statusFromErr < 600 ? statusFromErr : 503,
      code: 'AI_SERVICE_ERROR',
      message: BUSY_FRIENDLY_MESSAGE,
    };
  }
  return {
    status: statusFromErr && statusFromErr >= 400 && statusFromErr < 600 ? statusFromErr : 500,
    message: raw || BUSY_FRIENDLY_MESSAGE,
  };
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

async function withModelRetryAndFallback<T>(
  runForModel: (model: string) => Promise<T>,
  signal?: AbortSignal
): Promise<{ result: T; modelUsed: string }> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    try {
      const result = await runForModel(PRIMARY_MODEL);
      return { result, modelUsed: PRIMARY_MODEL };
    } catch (err) {
      lastError = err;
      if (signal?.aborted || !isOverloadedOrTransientError(err)) {
        throw err;
      }
      if (attempt < RETRY_DELAYS_MS.length) {
        await sleep(RETRY_DELAYS_MS[attempt], signal);
      }
    }
  }

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  try {
    const result = await runForModel(FALLBACK_MODEL);
    return { result, modelUsed: FALLBACK_MODEL };
  } catch (fallbackErr) {
    throw fallbackErr ?? lastError;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, model: PRIMARY_MODEL, fallbackModel: FALLBACK_MODEL });
  });

  // Streaming SSE endpoint for real-time AI Tutor & MCQ Explanations
  app.post('/api/ai/tutor/stream', async (req, res) => {
    const body = (req.body ?? {}) as TutorRequestBody;
    const mode: AiMode =
      body.mode === 'mcq' || body.mode === 'quiz' || body.mode === 'oral' ? body.mode : 'tutor';
    const language: ResponseLang =
      body.language === 'en' || body.language === 'bn' ? body.language : 'auto';
    const subject = typeof body.subject === 'string' ? body.subject.slice(0, 64) : 'all';
    const track = typeof body.track === 'string' ? body.track.slice(0, 32) : 'admission';
    const userPrompt = formatUserPrompt(body);

    if (!userPrompt) {
      res.status(400).json({ error: 'Please enter a question or MCQ details before sending.' });
      return;
    }
    if (userPrompt.length > 6000) {
      res.status(400).json({ error: 'Prompt is too long. Please keep questions under 6,000 characters.' });
      return;
    }

    const abortController = new AbortController();
    req.on('close', () => {
      abortController.abort();
    });

    try {
      const ai = getAiClient();
      const systemInstruction = buildSystemInstruction({ mode, language, subject, track });

      const recentHistory = Array.isArray(body.history)
        ? body.history
            .slice(-8)
            .filter((h) => h && (h.sender === 'student' || h.sender === 'ai') && typeof h.text === 'string' && h.text.trim())
            .map((h) => ({
              role: h.sender === 'student' ? ('user' as const) : ('model' as const),
              parts: [{ text: h.text.slice(0, 2500) }],
            }))
        : [];

      const { result: primed } = await withModelRetryAndFallback(async (modelName) => {
        const chat = ai.chats.create({
          model: modelName,
          history: recentHistory,
          config: {
            systemInstruction,
            ...(modelName === PRIMARY_MODEL
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });

        const streamResponse = await chat.sendMessageStream({ message: userPrompt });
        const iterator = streamResponse[Symbol.asyncIterator]();

        let firstText = '';
        while (!abortController.signal.aborted) {
          const step = await iterator.next();
          if (step.done) break;
          const c = step.value as GenerateContentResponse;
          const delta = c.text ?? '';
          if (delta) {
            firstText = delta;
            break;
          }
        }
        return { firstText, iterator };
      }, abortController.signal);

      if (abortController.signal.aborted) {
        return;
      }

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();

      if (primed.firstText) {
        res.write(`data: ${JSON.stringify({ delta: primed.firstText })}\n\n`);
      }

      while (!abortController.signal.aborted) {
        const step = await primed.iterator.next();
        if (step.done) break;
        const c = step.value as GenerateContentResponse;
        const delta = c.text ?? '';
        if (delta) {
          res.write(`data: ${JSON.stringify({ delta })}\n\n`);
        }
      }

      if (!abortController.signal.aborted) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err) {
      if (abortController.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
        if (!res.headersSent) {
          res.end();
        }
        return;
      }
      const mapped = mapGeminiError(err);
      if (!res.headersSent) {
        res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
      } else {
        res.write(`data: ${JSON.stringify({ error: mapped.message, code: mapped.code })}\n\n`);
        res.end();
      }
    }
  });

  // Non-streaming JSON fallback endpoint
  app.post('/api/ai/tutor', async (req, res) => {
    const body = (req.body ?? {}) as TutorRequestBody;
    const mode: AiMode =
      body.mode === 'mcq' || body.mode === 'quiz' || body.mode === 'oral' ? body.mode : 'tutor';
    const language: ResponseLang =
      body.language === 'en' || body.language === 'bn' ? body.language : 'auto';
    const subject = typeof body.subject === 'string' ? body.subject.slice(0, 64) : 'all';
    const track = typeof body.track === 'string' ? body.track.slice(0, 32) : 'admission';
    const userPrompt = formatUserPrompt(body);

    if (!userPrompt) {
      res.status(400).json({ error: 'Please enter a question or MCQ details before sending.' });
      return;
    }

    const abortController = new AbortController();
    req.on('close', () => {
      abortController.abort();
    });

    try {
      const ai = getAiClient();
      const systemInstruction = buildSystemInstruction({ mode, language, subject, track });
      const { result: response } = await withModelRetryAndFallback(
        (modelName) =>
          ai.models.generateContent({
            model: modelName,
            contents: userPrompt,
            config: {
              systemInstruction,
              ...(modelName === PRIMARY_MODEL
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          }),
        abortController.signal
      );

      res.json({ text: response.text ?? '' });
    } catch (err) {
      if (abortController.signal.aborted) return;
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Any unmatched /api/* route should return JSON 404 rather than falling back to index.html
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aspire Scholar server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Aspire Scholar server:', err);
  process.exit(1);
});
