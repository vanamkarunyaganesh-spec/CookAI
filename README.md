# CookAI

A GenAI cooking app built around three things:

1. **Use what I have** — list your ingredients, get dishes ranked by how well they fit, with missing items flagged.
2. **Make a specific dish** — name any dish, get a full recipe scaled to your servings and dietary needs.
3. **Cook-along mode** — the recipe is walked through **one step at a time** (not a wall of text), with an optional timer per step, and a "stuck? ask for help" box so you can get a real-time substitution or fix without leaving the step you're on.

## Stack
- **Backend:** Node.js + Express, calling the Groq API (free tier) for recipe generation and live cook-along help (`/server`)
- **Frontend:** React + Vite + Tailwind CSS (`/client`)

There's no recipe database — every recipe is generated fresh by the model, which is also what makes the ingredient-matching and live substitution help possible.

## 1. Get a Groq API key (free)
Create one at https://console.groq.com/keys — no credit card needed for the free tier.

## 2. Set up the backend
```bash
cd server
cp .env.example .env
# paste your key into GROQ_API_KEY
npm install
npm run dev
```
Runs at `http://localhost:5000`.

## 3. Set up the frontend
In a second terminal:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`.

## API endpoints
- `POST /api/recipes/suggest` — `{ ingredients: string[], dietary?, servings? }` → 5 ranked dish ideas with match scores and missing ingredients
- `POST /api/recipes/full` — `{ title, availableIngredients?, dietary?, servings? }` → complete structured recipe (ingredients + one-action-per-step method)
- `POST /api/cookalong/help` — `{ recipe, stepIndex, issue }` → short, context-aware advice for whatever you're stuck on at that exact step

## Customizing
- Step granularity / tone: edit the prompt in `server/routes/recipes.js` (`/full` route)
- How cook-along help is phrased: `server/routes/cookalong.js`
- Swap the model: `GROQ_MODEL` in `.env` (defaults to `llama-3.3-70b-versatile`) — see available models at https://console.groq.com/docs/models

## Deploying
- Backend: any Node host (Render, Railway, Fly.io). Set `GROQ_API_KEY` and `CLIENT_ORIGIN`.
- Frontend: any static host (Vercel, Netlify). Point it at your deployed backend URL.

**Note:** keep your Groq API key on the server only — never ship it to the frontend/browser.
