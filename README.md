# Unsent Letters Therapy

A private, emotionally safe space to say what you never could.

React + TypeScript + Vite + Tailwind + Framer Motion. Runs fully client-side with a mock therapist backend — no API key required.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects Vite. Keep defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. You'll get a public `https://<your-app>.vercel.app` URL to share.

No environment variables needed — the mock reflection logic lives in `src/mock/reflect.ts`.

## Swap in a real LLM later

Replace the body of `reflect()` in `src/mock/reflect.ts` with a `fetch` to your API route. The rest of the app stays untouched.
