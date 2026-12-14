import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { RESTAURANTS } from './src/data/mockData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Serve static food images and assets with caching
app.use('/images', express.static(path.join(__dirname, 'public/images'), {
  maxAge: '7d',
  fallthrough: true,
}));
app.use(express.static(path.join(__dirname, 'public'), {
  fallthrough: true,
}));

// Initialize GoogleGenAI client
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Build a compact, low-token menu catalog directly from real restaurant data for fast prefill & exact ID matching
interface IndexedDish {
  id: string;
  name: string;
  nameLower: string;
  cuisine: string;
  price: number;
}

const DISH_INDEX: IndexedDish[] = [];
const VALID_DISH_IDS = new Set<string>();

const COMPACT_MENU_CATALOG = RESTAURANTS.map(r => {
  const items = (r.menu || []).map(d => {
    VALID_DISH_IDS.add(d.id);
    DISH_INDEX.push({
      id: d.id,
      name: d.name,
      nameLower: d.name.toLowerCase(),
      cuisine: r.cuisine,
      price: d.price,
    });
    const tags = Array.isArray(d.dietary) && d.dietary.length > 0 ? ` [${d.dietary.join(',')}]` : '';
    return `${d.id}|${d.name}|$${d.price.toFixed(2)}${tags}`;
  });
  return `# ${r.cuisine} - ${r.name}\n${items.join('\n')}`;
}).join('\n');

const DISH_MARKER = 'DISH_IDS:';

function extractDishIds(fullText: string): string[] {
  const ids: string[] = [];
  const markerIdx = fullText.toUpperCase().lastIndexOf(DISH_MARKER);
  if (markerIdx !== -1) {
    const tail = fullText.slice(markerIdx + DISH_MARKER.length);
    const candidates = tail
      .split(/[\s,\[\]"'`]+/)
      .map(s => s.trim())
      .filter(Boolean);
    for (const c of candidates) {
      if (VALID_DISH_IDS.has(c) && !ids.includes(c)) {
        ids.push(c);
        if (ids.length >= 3) break;
      }
    }
  }

  // Fallback: match dishes explicitly named in the reply if marker was omitted or malformed
  if (ids.length === 0) {
    const lowerText = fullText.toLowerCase();
    for (const dish of DISH_INDEX) {
      const baseName = dish.nameLower.split('(')[0].trim();
      if (baseName.length > 5 && lowerText.includes(baseName)) {
        if (!ids.includes(dish.id)) {
          ids.push(dish.id);
          if (ids.length >= 3) break;
        }
      }
    }
  }

  return ids;
}

function buildSystemInstruction(language: string, dietary: string[], budget?: number | string): string {
  const langLabel = language === 'km' ? 'Khmer (ភាសាខ្មែរ)' : language === 'zh' ? 'Chinese (中文)' : 'English';
  return `You are the FoodCraft AI Sommelier, a fast, warm culinary concierge.
Language: Respond strictly in ${langLabel}.
${dietary.length ? `Dietary preferences: ${dietary.join(', ')}.` : ''}
${budget ? `Budget target: $${budget}.` : ''}

Rules:
1. Recommend 1 to 3 specific dishes from the Menu Catalog below that best match the user's craving, cuisine, budget, or dietary needs.
2. Keep your reply concise, appetizing, and conversational (2 to 3 short sentences max) so the user can order right away.
3. Never mention internal dish IDs in your reply text.
4. On a brand-new final line after your reply, output ONLY the exact matching IDs formatted as:
DISH_IDS: id1, id2

Menu Catalog (format: id|Name|$Price [Tags]):
${COMPACT_MENU_CATALOG}`;
}

interface ChatHistoryItem {
  sender: 'ai' | 'user';
  text: string;
}

function buildContents(message: string, history: ChatHistoryItem[]) {
  const recent = Array.isArray(history) ? history.slice(-6) : [];
  const turns = recent
    .filter(item => item && typeof item.text === 'string' && item.text.trim().length > 0)
    .map(item => ({
      role: item.sender === 'user' ? 'user' : 'model',
      parts: [{ text: item.text.trim() }],
    }));

  turns.push({
    role: 'user',
    parts: [{ text: message.trim() }],
  });

  return turns;
}

async function openRecommendationStream(contents: ReturnType<typeof buildContents>, systemInstruction: string) {
  if (!ai) {
    throw new Error('MISSING_API_KEY');
  }
  const params = {
    model: 'gemini-3.5-flash-lite',
    contents,
    config: {
      systemInstruction,
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MINIMAL,
      },
    },
  };

  try {
    return await ai.models.generateContentStream(params);
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 429 || status === 503) {
      await new Promise(resolve => setTimeout(resolve, 350));
      return await ai.models.generateContentStream(params);
    }
    throw err;
  }
}

// AI Sommelier Recommendation Route (supports fast real-time SSE streaming + standard JSON)
app.post('/api/ai/recommend', async (req, res) => {
  const { message, dietary = [], budget, language = 'en', history = [], stream = true } = req.body || {};

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  if (!ai) {
    return res.status(503).json({
      error: 'AI service is not configured. Please check your GEMINI_API_KEY in Settings > Secrets.',
    });
  }

  const systemInstruction = buildSystemInstruction(language, Array.isArray(dietary) ? dietary : [], budget);
  const contents = buildContents(message, history);
  const wantsStream = stream !== false && req.headers.accept?.includes('text/event-stream');

  if (!wantsStream) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.MINIMAL,
          },
        },
      });
      const fullText = (response.text || '').trim();
      const markerIdx = fullText.toUpperCase().lastIndexOf(DISH_MARKER);
      const reply = (markerIdx !== -1 ? fullText.slice(0, markerIdx) : fullText).trim();
      const recommendedDishIds = extractDishIds(fullText);
      return res.json({ reply, recommendedDishIds });
    } catch (error) {
      console.error('AI Recommend error:', error);
      return res.status(502).json({
        error: 'Unable to reach the AI chef right now. Please try again in a moment.',
      });
    }
  }

  // Real-time Server-Sent Events streaming for instant first-token response
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  let clientClosed = false;
  res.on('close', () => {
    if (!res.writableEnded) {
      clientClosed = true;
    }
  });

  const sendEvent = (payload: Record<string, unknown>) => {
    if (!clientClosed && !res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };

  try {
    const responseStream = await openRecommendationStream(contents, systemInstruction);

    let fullText = '';
    let pending = '';
    let markerReached = false;
    const HOLDBACK = DISH_MARKER.length + 2;

    for await (const chunk of responseStream) {
      if (clientClosed) break;
      const chunkText = chunk.text || '';
      if (!chunkText) continue;

      fullText += chunkText;
      if (markerReached) continue;

      pending += chunkText;
      const markerIdx = pending.toUpperCase().indexOf(DISH_MARKER);
      if (markerIdx !== -1) {
        const cleanVisible = pending.slice(0, markerIdx).replace(/\s+$/, '');
        if (cleanVisible) {
          sendEvent({ type: 'delta', text: cleanVisible });
        }
        pending = '';
        markerReached = true;
      } else if (pending.length > HOLDBACK) {
        const emitNow = pending.slice(0, pending.length - HOLDBACK);
        pending = pending.slice(pending.length - HOLDBACK);
        if (emitNow) {
          sendEvent({ type: 'delta', text: emitNow });
        }
      }
    }

    if (!clientClosed) {
      if (!markerReached && pending) {
        const cleanRemaining = pending.replace(/\s+$/, '');
        if (cleanRemaining) {
          sendEvent({ type: 'delta', text: cleanRemaining });
        }
      }
      const recommendedDishIds = extractDishIds(fullText);
      sendEvent({ type: 'dishes', recommendedDishIds });
      sendEvent({ type: 'done' });
      res.end();
    }
  } catch (error: unknown) {
    console.error('AI Recommend stream error:', error);
    const status = (error as { status?: number })?.status;
    let errorMessage = 'Unable to get a recommendation right now. Please try again.';
    if (status === 403 || status === 400) {
      errorMessage = 'AI key authorization failed. Please check your API key in Settings > Secrets.';
    } else if (status === 429) {
      errorMessage = 'Too many requests right now. Please wait a second and try again.';
    }
    sendEvent({ type: 'error', error: errorMessage });
    if (!res.writableEnded) {
      res.end();
    }
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, () => {
    console.log(`FoodCraft server running on http://localhost:${port}`);
  });
}

startServer();
