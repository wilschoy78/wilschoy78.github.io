# AI Portfolio Assistant — Implementation Documentation

This document explains how the built-in AI chatbot works in this repository, how it replaced the expired external Flowise embed, how requests flow between the browser and the server, and how to configure, maintain, or extend it.

## 1. Overview & Motivation

Previously, the portfolio loaded an external Flowise chat widget (`cloud.flowiseai.com`) via a script injected in `Layout.tsx`. Once that external service expired, the chatbot stopped responding.

It has been replaced with a self-contained **Retrieval-Augmented Generation (RAG)** assistant that lives inside this repository:

- **Primary mode (Node.js server + Gemini AI):** Uses the `@google/genai` SDK (`ai.interactions.create` with model `gemini-helium`) behind a server-side `POST /api/chat` endpoint, grounded strictly in retrieved portfolio data.
- **Automatic fallback mode (Browser local search):** When the server has no `GEMINI_API_KEY`, experiences a rate limit/error, times out (12 s), or the site is deployed as a static site (such as **GitHub Pages**, where no `/api/chat` backend exists), the widget automatically falls back to deterministic local search over the exact same knowledge base.
- **Transparent source labeling:** Every assistant reply displays either `AI assistant` or `Local search` (plus a short status note when the server returns a fallback reason) so visitors always know how an answer was generated.

---

## 2. Architecture & Request Flow

```
Visitor submits question in <PortfolioAssistant />
  │
  ├── Saves message to React state + localStorage (max 30 messages)
  │
  └── POST /api/chat  { message, history (last 6 turns) }   (12 s timeout)
        │
        ├── Express validates rate limit (25 req/min/IP), body size (16 KB),
        │   message length (≤ 600 chars), and history schema
        │
        ├── retrieveRelevantChunks(message, 6) from src/data/knowledgeBase.ts
        │   └── Weighted scoring across keywords, title, section, content,
        │       exact phrases, stop-word filtering, and synonym expansion
        │
        ├── extractUniqueLinks(chunks, 3) filtered against ALLOWED_ROUTES
        │
        ├── If GEMINI_API_KEY is missing → 503 MISSING_KEY
        │
        └── Calls ai.interactions.create({ model: 'gemini-helium',
              input, system_instruction, generation_config: { thinking_level: 'low' },
              store: false })
              │
              ├── 200 OK → { text, links, source: 'ai' }
              └── 429 / 502 → structured error JSON

If /api/chat fails, returns non-OK, times out, or is absent (static hosting):
  └── buildLocalFallbackAnswer(message) runs in the browser
        └── Returns top matching chunk(s) + up to 3 validated route links
            labeled as "Local search"
```

---

## 3. Key Files

| File | Responsibility |
| --- | --- |
| `src/data/projectFacts.ts` | Pure-text metadata for all 9 projects without static image imports, allowing both Vite (browser) and `tsx`/Node.js (server) to import the data cleanly. |
| `src/data/projects.ts` | Browser-only module that combines `projectFacts` with local `.jpg` thumbnail imports and SVG preview variants. |
| `src/data/knowledgeBase.ts` | Isomorphic RAG knowledge base (29 structured chunks) plus `ALLOWED_ROUTES`, `STARTER_QUESTIONS`, `retrieveRelevantChunks()`, `extractUniqueLinks()`, and `buildLocalFallbackAnswer()`. |
| `server.ts` | Express server hosting `POST /api/chat`, rate limiting, input validation, Gemini Interactions API call, and Vite middleware (dev) or static `dist/` + SPA fallback (production). |
| `src/components/ui/PortfolioAssistant.tsx` | Floating bottom-right chat widget with light/dark theme support, starter prompts, persistent history, clear button, safe `<Link>` rendering, and automatic fallback. |
| `src/components/layout/Layout.tsx` | Mounts `<PortfolioAssistant />` across all pages (replacing the old Flowise script). |
| `.env.example` | Placeholder template listing `GEMINI_API_KEY=` without storing secrets. |
| `CHATBOT_QA.md` | Curated FAQ reference that complements the structured portfolio data. |

---

## 4. Knowledge Base & Retrieval Design

`src/data/knowledgeBase.ts` constructs **29 knowledge chunks** directly from the site's TypeScript data modules so content stays in sync automatically:

- **Profile & Contact:** Bio, location, availability, response time, email, phone, social links (`src/data/navigation.ts`).
- **Resume / CV:** Printable A4 resume page (`/resume`) and downloadable `wilson-gayo-cv-2025.pdf`.
- **AI Personal Tutor Plugin:** Moodle block plugin (`block_ai_tutor` v1.0.0), compatibility (Moodle 3.9–5.2), and download details (`/ai-personal-tutor`).
- **3D Array Data Structures Presentation:** Interactive Three.js / WebGL / GSAP teaching demo (`/arrays.html`).
- **Services (5):** One overview chunk plus one chunk per service from `src/data/services.ts`.
- **Projects (9):** One overview chunk plus one chunk per project from `src/data/projectFacts.ts`.
- **Skills (29 across 6 categories):** Generated from `src/data/skills.ts`.
- **Experience & Education:** Industry roles, teaching/academic roles, and degrees from `src/data/experience.ts`.
- **Certifications (27 PDFs):** 9 Credly digital credentials and 18 IBM SkillsBuild Completed Learning courses from `src/data/certifications.ts`.
- **Curated FAQ:** How the website is built, consultations, weekend availability, and quotes.

### Why `projectFacts.ts` Is Split from `projects.ts`

`src/data/projects.ts` imports local `.jpg` files through Vite. Importing those asset modules directly inside Node.js (`tsx server.ts`) would crash the server runtime. Splitting pure text metadata into `src/data/projectFacts.ts` allows `knowledgeBase.ts` and `server.ts` to share the exact same single source of truth with zero bundler dependencies.

### Retrieval Scoring (`retrieveRelevantChunks`)

1. Normalizes text, strips common stop words, and expands synonyms (e.g., `cv` ↔ `resume`, `certs` → `certificates`/`credly`/`ibm`, `erp` → `erpnext`/`frappe`, `lms` → `moodle`).
2. Scores each chunk using weighted signals:
   - Exact phrase match in title or content: `+10`
   - Exact keyword match: `+5` (partial keyword match: `+2.5`)
   - Title match: `+4`
   - Section match: `+2`
   - Content match: `+1.5`
   - Overview/summary chunk tie-breaker: `+0.6`
3. Sorts descending and returns the top `topK` chunks (`6` for server Gemini context, `3` for client fallback).
4. Extracts up to 3 unique navigation links validated against `ALLOWED_ROUTES`.

---

## 5. Server Endpoint (`POST /api/chat`)

Implemented in `server.ts`:

- **Runtime:** Express on `0.0.0.0:${PORT}` (default `3000`). Uses Vite middleware in development and serves `dist/` with SPA fallback in production.
- **Request Body:**
  ```json
  {
    "message": "What IBM & Credly certificates do you have?",
    "history": [
      { "role": "user", "text": "..." },
      { "role": "assistant", "text": "..." }
    ]
  }
  ```
- **Response Body (`200 OK`):**
  ```json
  {
    "text": "...",
    "links": [{ "label": "View Certificates", "to": "/education" }],
    "source": "ai"
  }
  ```
- **Error Responses:**
  - `400 INVALID_INPUT` / `MESSAGE_TOO_LONG`: Empty message or over 600 characters.
  - `429 RATE_LIMITED`: Exceeded 25 requests per minute per IP.
  - `429 QUOTA_EXHAUSTED`: Upstream Gemini rate limit reached.
  - `503 MISSING_KEY`: `GEMINI_API_KEY` is not configured in the server environment.
  - `502 EMPTY_RESPONSE` / `UPSTREAM_ERROR`: Upstream Gemini error or empty response.
- **Gemini Configuration:**
  - Uses `GoogleGenAI` from `@google/genai` with `process.env.GEMINI_API_KEY`.
  - Calls `ai.interactions.create()` with `model: 'gemini-helium'`, `generation_config: { thinking_level: 'low' }`, and `store: false`.
  - Grounds answers strictly via `system_instruction` instructing the model to rely only on the retrieved portfolio context and never output HTML.

---

## 6. Frontend Widget (`PortfolioAssistant.tsx`)

- **Floating UI:** Fixed bottom-right trigger button and expandable panel styled with Tailwind CSS (`dark:` variants synced to the site theme) and animated with Framer Motion. Hidden during printing (`print:hidden`).
- **Persistence:** Saves up to 30 messages in `localStorage` under the key `wilson_portfolio_chat_v1`.
- **UX Features:**
  - 5 suggested starter questions shown on an empty conversation.
  - Clickable internal route chips (`<Link>`) rendered from retrieved metadata.
  - Clear conversation button (`Trash2`) removing state and `localStorage`.
  - `Escape` key closes the panel; auto-focuses the input on open; auto-closes after following a link on narrow viewports (`< 640px`).
  - `12s` `AbortController` timeout before falling back to local search.

---

## 7. Security Safeguards

- **Server-side API key:** `GEMINI_API_KEY` is read exclusively from `process.env` in `server.ts` and is never exposed in client bundles or UI settings.
- **Request limits & validation:** Express caps JSON payloads at `16kb`, enforces a `600`-character message limit, sanitizes the last `6` history items to valid `{ role, text }` shapes, and applies an in-memory per-IP rate limit (`25` requests/minute).
- **Safe rendering:** All messages render as plain React text nodes (no `dangerouslySetInnerHTML`). Navigation links are allow-listed against `ALLOWED_ROUTES` on both the server and the client.
- **Stateless AI calls:** `store: false` avoids retaining visitor prompts on the AI API side.

---

## 8. Running & Configuring

### Local Development (Full AI + Fallback)

```bash
npm install
export GEMINI_API_KEY="your-api-key"   # optional; omit to test local fallback
npm run dev
```

`npm run dev` runs `tsx server.ts`, serving both the Vite frontend and `POST /api/chat` on `http://localhost:3000`.

### Static Hosting (GitHub Pages)

```bash
npm run build
npm run deploy
```

GitHub Pages serves only the static `dist/` folder with no Node.js backend. The widget automatically detects that `/api/chat` is unavailable and answers questions using `buildLocalFallbackAnswer()` in the browser, labeled `Local search`.

### Updating Portfolio Data or FAQ Content

1. Update the corresponding data module (`src/data/projectFacts.ts`, `src/data/services.ts`, `src/data/skills.ts`, `src/data/experience.ts`, `src/data/certifications.ts`, or `src/data/navigation.ts`) — the knowledge base picks up changes automatically.
2. To add new FAQ entries, starter prompts, or search synonyms, edit `knowledgeBase`, `STARTER_QUESTIONS`, or `SYNONYMS` in `src/data/knowledgeBase.ts`.
3. If adding a new page route, add it to `ALLOWED_ROUTES` in `src/data/knowledgeBase.ts` so clickable chips can link to it.
