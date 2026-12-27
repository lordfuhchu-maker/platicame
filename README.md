# Platícame

A Spanish learning app for practical Mexican Spanish. It installs on a phone or tablet from the browser (a PWA) and runs on GitHub Pages for free.

## What's inside

- **Lesson path:** 22 units from beginner to upper intermediate (A1 to B2): greetings, café, numbers and time, market, transport, work, past tense, plans, opinions, solving problems. Each unit has 3 short lessons and a role-play chat.
- **Exercises:** match pairs, word and sentence choice, word tiles, fill in the blank, listen and pick, listen and type, and speak out loud.
- **Game parts:** XP, a daily goal, a streak, 5 lives that refill (one every 30 minutes), a review of your mistakes, and a placement test.
- **AI conversation partner:** role-play scenes (taquería, tianguis, taxi, a daily stand-up at work, calling the landlord, and more). It answers in Mexican Spanish at your level, corrects your last message gently, offers hints, and gives a summary with a score at the end.
- **Exam tab:** practice for Mexico's naturalisation exams (history and culture, civics, traditions, Spanish), with explanations and a timed mock test. Practice questions, not the official ones.
- **Animated scenes:** short cartoon conversations with spoken lines, highlighted captions, English toggle, slow mode and an act-it-out mode.
- **Daily plan and spaced review:** a 5-step plan each day and review cards that come back right before you'd forget them.
- **English words in chat:** say or type a word in English and your partner gives the Spanish and saves it for review.
- **Works offline:** lessons work without internet once the app has loaded once. The conversation partner needs internet.

## Put it on GitHub Pages

1. On GitHub, create a new repository, for example `platicame`. It can be private if your plan allows Pages on private repos; otherwise make it public.
2. Upload everything in this folder, keeping the folders as they are (`.github/workflows/pages.yml`, `icons/`, `vendor/`, `api/`). The easiest way is **Add file → Upload files** and dragging the whole folder in. The `.github` folder is hidden on some computers, so check that `pages.yml` made it.
3. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy Platícame to GitHub Pages" run should go green in about a minute. If it didn't start, open it and press **Run workflow**.
5. The app is at `https://<your-user>.github.io/platicame/`.

Every time you push to `main`, the site updates.

## Install on your phone and tablet

- **iPhone or iPad:** open the link in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open the link in Chrome, open the menu and tap **Install app** (or the **Instalar la app** button under Perfil).

Progress is saved on each device. To move it, use **Perfil → Copiar progreso** on one device and **Pegar progreso** on the other.

## Turn on the AI conversation partner

1. Create an API key in the Claude Console (platform.claude.com → API keys). Using the API is billed to that account.
2. In the app, go to **Perfil → Compañero de IA**, paste the key and tap **Guardar clave**.
3. Pick a model. Claude Opus 5.5 gives the best conversations; Claude Haiku 5.5 is much cheaper and faster and is fine for daily practice.

**Where the key lives:** only in that device's browser storage. The app sends it straight to `api.anthropic.com` and nowhere else. It is never in the progress code you copy between devices. Anyone who uses that device and browser can use it, so tap **Borrar clave** on a shared device. You'll enter it once on each device.

## Moving to Vercel later (optional)

If you'd rather keep the key on a server:

1. Import the repo into Vercel. `api/chat.js` becomes a function at `/api/chat`.
2. Add `ANTHROPIC_API_KEY` in the project's environment variables.
3. In `index.html`, set `const SERVER_AI = '/api/chat';` near the top of the script.
4. Turn on Vercel's password or login protection for the project, so nobody else can spend your API credit.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app: content, lessons, chat, settings |
| `manifest.webmanifest`, `icons/` | Lets phones install it as an app |
| `sw.js` | Keeps the app working offline |
| `data/units.js`, `data/scenes.js`, `data/exam.js` | Extra units, the animated scenes and the exam questions |
| `vendor/anthropic-sdk.js` | Anthropic's official TypeScript SDK (v1.22.0), bundled for the browser |
| `.github/workflows/pages.yml` | Publishes to GitHub Pages on every push |
| `api/chat.js`, `package.json` | Only for the optional Vercel setup |

## Adding content

Units live in the `U` list near the top of the script in `index.html`. Each unit has 10 words (`w`), 8 sentences (`s`), 4 fill-in-the-blank items (`f`) and a role-play scene (`sc`, defined in `SC`). Add a unit by copying one and changing the text.
