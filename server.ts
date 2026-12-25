import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  retrieveRelevantChunks,
  extractUniqueLinks,
  ALLOWED_ROUTES,
} from './src/data/knowledgeBase.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_ITEMS = 6;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 25;

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(clientKey);
  if (!entry || now >= entry.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface IncomingHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeHistory(raw: unknown): IncomingHistoryItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is IncomingHistoryItem => {
      if (!item || typeof item !== 'object') return false;
      const candidate = item as Record<string, unknown>;
      return (
        (candidate.role === 'user' || candidate.role === 'assistant') &&
        typeof candidate.text === 'string' &&
        candidate.text.trim().length > 0
      );
    })
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, MAX_MESSAGE_LENGTH),
    }));
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/chat', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      return res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      });
    }

    const body = req.body as Record<string, unknown> | undefined;
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!rawMessage) {
      return res.status(400).json({ error: 'Message is required.', code: 'INVALID_INPUT' });
    }
    if (rawMessage.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
        code: 'MESSAGE_TOO_LONG',
      });
    }

    const history = sanitizeHistory(body?.history);
    const chunks = retrieveRelevantChunks(rawMessage, 6);
    const links = extractUniqueLinks(chunks, 3).filter((link) => ALLOWED_ROUTES.has(link.to));

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'AI assistant is not configured on this server.',
        code: 'MISSING_KEY',
      });
    }

    const contextBlock = chunks
      .map(
        (chunk, idx) =>
          `[${idx + 1}] ${chunk.title} (Page: ${chunk.route})\n${chunk.content}`
      )
      .join('\n\n');

    const transcriptBlock =
      history.length > 0
        ? history
            .map((turn) => `${turn.role === 'user' ? 'Visitor' : 'Assistant'}: ${turn.text}`)
            .join('\n')
        : '';

    const systemInstruction = [
      "You are the friendly, concise portfolio assistant for Wilson A. Gayo's personal website.",
      'Answer ONLY using the grounded portfolio context provided below. Do not invent projects, rates, credentials, or personal facts not supported by the context.',
      'If a visitor asks something outside the portfolio, politely explain that you can only answer questions about Wilson Gayo, his services, projects, skills, experience, education, IBM/Credly certificates, AI Personal Tutor plugin, and contact details.',
      'Keep replies clear, warm, and brief (2 to 4 short sentences, or a short plain-text bullet list when listing multiple items). Do not output HTML.',
      'When relevant, naturally mention the matching page path (such as /services, /projects, /education, /ai-personal-tutor, /skills, /resume, or /contact).',
      '',
      'Grounded Portfolio Context:',
      contextBlock,
    ].join('\n');

    const promptInput = transcriptBlock
      ? `Recent conversation:\n${transcriptBlock}\n\nLatest visitor question: ${rawMessage}`
      : rawMessage;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        return res.status(502).json({
          error: 'The AI service returned an empty response.',
          code: 'EMPTY_RESPONSE',
        });
      }

      return res.json({
        text: answer,
        links,
        source: 'ai',
      });
    } catch (err) {
      console.error('[api/chat] Gemini interaction error:', err);
      const status = (err as { status?: number })?.status;
      return res.status(status === 429 ? 429 : 502).json({
        error:
          status === 429
            ? 'AI rate limit reached. Showing local portfolio search instead.'
            : 'AI service is temporarily unavailable.',
        code: status === 429 ? 'QUOTA_EXHAUSTED' : 'UPSTREAM_ERROR',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        return next();
      }
      return res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
