# Joel Jacob — AI Portfolio

An AI-powered interactive portfolio where visitors chat with an AI avatar to explore Joel's engineering career, projects, and skills.

**Tech stack:** Next.js 15 · Tailwind v4 · Vercel AI SDK · Groq Llama-3.1-70B · motion/react · Geist

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure your AI provider

Copy `.env.example` to `.env.local` and add your key:

```bash
cp .env.example .env.local
```

**Recommended — Groq (fast, free tier):**
1. Sign up at [console.groq.com](https://console.groq.com)
2. Create an API key
3. Add to `.env.local`:
```
GROQ_API_KEY=your_key_here
```

**Alternative — OpenAI:**
```
OPENAI_API_KEY=your_key_here
```
The route auto-detects which key is present. Groq takes priority.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Customisation

### Update personal info
Edit **`lib/prompt.ts`** — this is the AI's complete knowledge base. Update:
- Your contact email / phone / Calendly link
- Any new projects or achievements
- Tone and personality guidelines

### Add real project screenshots
Replace placeholder images in **`components/ProjectCards.tsx`**:
1. Put screenshots in `public/screenshots/`
2. Update the `image` field in each project:
```ts
image: '/screenshots/your-project.png',
```

### Update project details
Still in `components/ProjectCards.tsx` — edit `PROJECTS` array with real titles, descriptions, metrics, and tech stacks.

### Update Calendly / booking link
Search for `cal.com/joel-jacob` in `components/ChatInterface.tsx` and `lib/prompt.ts` and replace with your real link.

### Change the avatar
The avatar is a pure SVG in `components/Avatar.tsx`. You can:
- Swap it for a Lottie animation (install `lottie-react`, replace the SVG)
- Replace with an actual photo using `<Image>` with CSS breathing animation
- Use React Three Fiber for a 3D mesh (add `@react-three/fiber` and `@react-three/drei`)

---

## Deployment (Vercel)

```bash
# Push to GitHub, then connect repo to Vercel
# Or deploy directly:
npx vercel --prod
```

Add your `GROQ_API_KEY` (or `OPENAI_API_KEY`) in the Vercel project environment variables.

---

## File Structure

```
app/
  layout.tsx          — Root layout with Geist fonts + ThemeProvider
  page.tsx            — Entry: renders ChatInterface + MouseEffect
  globals.css         — CSS variables (dark/light tokens), animations
  api/chat/route.ts   — Vercel AI SDK streaming endpoint

components/
  Avatar.tsx          — Animated SVG avatar (idle / thinking / speaking)
  ChatInterface.tsx   — Main orchestrator: chat state, layout, transitions
  MessageBubble.tsx   — Chat bubbles + markdown rendering + typing indicator
  MouseEffect.tsx     — Canvas rainbow trail + click splash ring
  ProjectCards.tsx    — Inline project cards shown after "projects" query
  SuggestionChips.tsx — Floating prompt chips on load
  ThemeToggle.tsx     — Sun / Moon toggle button

lib/
  prompt.ts           — Full AI system prompt (Joel's knowledge base)
  theme.tsx           — Dark / light theme context + CSS class toggle
```

---

## Switching to OpenAI

If you prefer OpenAI, just set `OPENAI_API_KEY` in `.env.local` (and leave `GROQ_API_KEY` unset). The route handler in `app/api/chat/route.ts` checks `GROQ_API_KEY` first, then falls back to `OPENAI_API_KEY`.

To change the model, edit `app/api/chat/route.ts`:
```ts
return openai('gpt-4o')  // or 'gpt-4o-mini' for cheaper
```
