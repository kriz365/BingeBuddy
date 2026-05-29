# 🎬 BingeBuddy — Premium Cinema Experience

BingeBuddy is a premium, immersive cinema-themed movie recommender. Pick a mood or genre, and AI curates five films tailored to your vibe — presented with theatrical loading curtains, genre-gradient card heroes, vibe-match scores, and flip cards that reveal why each pick fits you.

---

## ✨ Features

### AI-Powered Recommendations

- Uses the **Groq API** (`llama-3.3-70b-versatile`) to generate five personalized movie picks per search.
- Each result includes title, year, genre, director, cast, trivia, a vibe-match score, and a personalized explanation.

### Vibe Match Score

- Every card shows a **circular vibe meter** (conic-gradient) with a match percentage from **70–99**.
- **Green** (`#21d07a`) for scores **85+**; **yellow** (`#d2d531`) for **70–84**.
- Labeled **"Vibe Match"** in the top-right corner of each card.

### Mood Board Theming

- After results load, the app detects the **dominant genre** across all five picks.
- The full-page **background gradient** and **`--accent-color`** shift to match:

  | Genre              | Theme          |
  | ------------------ | -------------- |
  | Thriller / Horror  | Deep red tones |
  | Sci-Fi / Action    | Cool blue tones|
  | Romance / Drama    | Magenta tones  |
  | Comedy             | Gold tones     |
  | Fantasy / Animation| Purple tones   |

- Theme resets when you start a new search.

### "Why This For You" Flip Cards

- Click any movie card to **flip** it and read 2–3 sentences explaining why that film matches your exact vibe.
- Click again to flip back to the front (hero, title, genre pills, vibe score).
- Smooth 3D flip animation with film-grain hero styling on the front.

### Cinema UI

- **Genre-gradient heroes** instead of poster images — each card uses a mood-matched gradient with title, year, grain overlay, and vignette.
- Dark cinema palette with dynamic accent colors.
- Vintage typography (Limelight & Playfair Display).
- Popcorn loading animation and sliding red curtains.
- Falling cinema icons (tickets, stars, film reels) in the background.

---

## 🚀 Quick Start

### 1. Add your Groq API key

Open `ai.js` and paste your key:

```js
const GROQ_API_KEY = "your_groq_api_key_here";
```

Get a free key at [console.groq.com](https://console.groq.com).

### 2. Install dependencies & run the dev server

```bash
npm install
npm run dev
```

This starts a **Vite dev server** at `http://localhost:3000` (or the next available port).

### 3. Use the app

1. Open `http://localhost:3000` in your browser.
2. Select a **mood** (Happy, Sad, Excited, Relaxed, Mysterious, Romantic) or a **genre** (Action, Comedy, Drama, etc.).
3. Click **Get Recommendations**.
4. Click any card to flip it and read **"Why this for you"**.

---

## 🔌 Two Running Modes

### Dev Server (Recommended) — Full AI

```bash
npm run dev
```

- Vite serves the app over HTTP and provides a **server-side proxy** at `/api/recommend`.
- The proxy forwards requests to the Groq API from the server, avoiding browser CORS restrictions.
- Your API key stays on the server side and is never exposed to the browser network tab.
- Works on **any localhost port** — if port 3000 is busy, Vite auto-selects the next available port.

### Double-click `index.html` — Offline Only

- Opening `index.html` directly loads the page via the `file://` protocol.
- **AI recommendations will not work** — browsers block API requests from `file://` pages.
- The app gracefully **falls back to the embedded offline database** (`moviesDB` / `genreDB` in `main.js`) and shows a toast notification.
- Use this mode if you just want to preview the UI without setting up Node.js.

---

## 🏗️ Architecture

```text
User selects mood/genre
        ↓
handleSearch() → reset mood theme → show curtains + popcorn loader
        ↓
getAIRecommendations() in ai.js
        ↓
  ┌─ Dev server? → POST /api/recommend → Vite proxy → Groq API
  └─ file:// ?   → immediately throws → offline fallback
        ↓
(on success) mapAiResultsToMovies()
(on failure) getOfflineMovies() → mapOfflineMoviesToCards()
        ↓
detectDominantGenre() → applyMoodBoardTheme() (background + accent shift)
        ↓
displayMovies() → flip cards with vibe badges + gradient heroes
        ↓
Card click → toggle .flipped → show personalized "Why this for you"
```

---

## 📁 Project Structure

```text
bingebuddy/
├── index.html          Main app (loads ai.js → main.js)
├── styles.css          Cinema theme, flip cards, vibe meters, mood-board variables
├── ai.js               Groq API client: endpoint detection, recommendations, JSON parsing
├── main.js             UI logic, mood board theming, flip cards, embedded moviesDB/genreDB
├── vite.config.js      Vite config with Groq API proxy plugin
├── package.json        Project metadata & scripts
├── movies-db.js        Standalone embedded movie data (reference copy)
├── demo.html           Demo variant (no AI, standalone)
├── demo.js             Demo logic (self-contained, no API calls)
├── script.js           Legacy TMDB script (not used by index.html)
├── QUICKSTART.md       Quick start guide
└── README.md           This file
```

---

## 🛠️ Tech Stack

| Layer       | Technology                                           |
| ----------- | ---------------------------------------------------- |
| Structure   | HTML5 — semantic layout, modal, results grid         |
| Styling     | CSS3 — custom properties, Grid, 3D transforms, conic-gradient meters |
| Logic       | Vanilla JavaScript (ES6) — AI mapping, theme engine, flip cards |
| AI          | Groq API (`llama-3.3-70b-versatile`) via `ai.js`    |
| Dev Server  | Vite 5 — HMR, server-side API proxy                 |
| Typography  | Google Fonts — Limelight, Playfair Display           |
| Icons       | Font Awesome 6                                       |

---

## 🔧 Troubleshooting

| Problem                              | Cause                                      | Fix                                                              |
| ------------------------------------ | ------------------------------------------ | ---------------------------------------------------------------- |
| "AI unavailable — offline picks"     | Opened via `file://` or API key missing    | Run `npm run dev` and open `http://localhost:3000`               |
| Page is blank when double-clicking   | Browser blocking scripts                   | Use the dev server, or try a different browser                   |
| Port 3000 already in use             | Another process on that port               | Vite auto-picks the next port — check the terminal output        |
| Groq API error (401)                 | Invalid or expired API key                 | Get a new key at [console.groq.com](https://console.groq.com)   |
| Groq API error (429)                 | Rate limit exceeded                        | Wait a minute and try again (free tier has limits)               |

---

## 📱 Browser Compatibility

Works best on:
- Chrome (recommended)
- Firefox
- Safari
- Edge

---

**Ready to discover your next favorite movie? 🍿**
