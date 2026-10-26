# LexiEase — Frontend

React + Vite + TypeScript + Tailwind frontend for LexiEase, an AI text
simplification tool. This app only talks to your FastAPI backend over REST —
no ML libraries are used here.

## 1. Install

```bash
npm install
```

## 2. Configure environment

```bash
cp .env.example .env
```

`.env`:

```env
VITE_API_URL=http://127.0.0.1:8000
VITE_USE_MOCK=true
```

- `VITE_API_URL` — base URL of your FastAPI server (no trailing slash, no `/api/simplify`).
- `VITE_USE_MOCK` — `true` returns a canned response with no network call, so you can build/demo the UI before the backend exists. Set to `false` to hit the real API.

## 3. Run

```bash
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## 4. Test in mock mode

With `VITE_USE_MOCK=true`, click **Simplify Text** — you'll get a canned
simplified response and readability numbers after a short simulated delay.
Nothing is sent over the network.

## 5. Connect your FastAPI backend

1. Start your backend, e.g. `uvicorn app.main:app --reload`.
2. Set `VITE_USE_MOCK=false` in `.env`.
3. Set `VITE_API_URL` to wherever it's running, e.g. `http://127.0.0.1:8000`.
4. Restart `npm run dev` (Vite only reads `.env` on startup).

The frontend calls `POST ${VITE_API_URL}/api/simplify`. Everything else in
the UI is unaffected by this change — no other files need editing.

## 6. Required backend response shape

Request body:

```json
{ "text": "The committee deemed the proposal unnecessarily complicated." }
```

Response body:

```json
{
  "original_text": "The committee deemed the proposal unnecessarily complicated.",
  "simplified_text": "The committee thought the proposal was too complicated.",
  "readability": { "before": 45, "after": 72 }
}
```

`readability` is optional — omit it entirely (or omit `before`/`after`
individually) and the readability card simply won't render. No fields need
to change on the frontend when you add it later.

Non-2xx responses are treated as an API error and shown to the user as
"Something went wrong while simplifying your text. Please try again."

## Project structure

```
src/
├── api/simplificationApi.ts   # only place fetch() is called; mock-mode logic lives here
├── types/simplification.ts    # request/response types, ApiError
├── components/                # Navbar, Hero, Simplifier, TextInput, SimplifiedResult,
│                               # ReadabilityCard, HowItWorks, Features, ExampleSection,
│                               # About, Footer
├── App.tsx
└── main.tsx
```

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```
