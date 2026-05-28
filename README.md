# BingeBuddy - Premium Cinema Experience

![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Version](https://img.shields.io/badge/Version-3.0.0-orange?style=flat-square)

BingeBuddy is a premium, immersive cinema-theatre movie recommender. Pick a mood or genre, and AI curates five films tailored to your vibe—presented with theatrical loading curtains, genre-gradient card heroes, vibe match scores, and flip cards that reveal why each pick fits you.

## Features

### AI-Powered Recommendations

- Uses the **Groq API** (`llama-3.3-70b-versatile`) to generate five personalized movie picks per search.
- Each result includes title, year, genre, director, cast, trivia, and a short reason.

### Vibe Match Score (Rotten Tomatoes style)

- Every card shows a **circular vibe meter** (conic-gradient) with a match percentage from **70–99**.
- **Green** (`#21d07a`) for scores **85+**; **yellow** (`#d2d531`) for **70–84**.
- Labeled **"Vibe Match"** in the top-right corner of each card.

### Mood Board Header

- After results load, the app detects the **dominant genre** across all five picks.
- The full-page **background gradient** and **`--accent-color`** (headings, borders, buttons) shift to match:
  - Thriller / Horror → deep red tones
  - Sci-Fi / Action → cool blue tones
  - Romance / Drama → magenta tones
  - Comedy → gold tones
  - Fantasy / Animation → purple tones
- Theme resets when you start a new search or click **New Search**.

### "Why This For You" Flip Cards

- Click any movie card to **flip** it and read 2–3 sentences explaining why that film matches your exact vibe.
- Click again to flip back to the front (hero, title, genre pills, vibe score).
- Smooth 3D flip animation with film-grain hero styling on the front.

### Cinema UI

- **Genre-gradient heroes** instead of poster images—each card uses a mood-matched gradient with title, year, grain, and vignette.
- Dark cinema palette with dynamic accent colors.
- Vintage typography (Limelight & Playfair Display).
- Popcorn loading animation and sliding red curtains.
- Embedded `moviesDB` / `genreDB` in `main.js` preserved for offline reference data.

## Quick Start

1. Open the project folder and add your **Groq API key** in `ai.js`:
   ```js
   const GROQ_API_KEY = "your_key_here";
   ```
   Get a free key at [console.groq.com](https://console.groq.com).

2. **Double-click `index.html`** (or serve the folder with any static server).

3. Select a **mood** or **genre**, then click **Get Recommendations**.

4. Click a card to flip it and read **Why this for you**.

## Tech Stack

- **HTML5** — Semantic layout, modal, results grid
- **CSS3** — Custom properties, Grid, flip-card 3D transforms, conic-gradient meters, mood-board theming
- **Vanilla JavaScript (ES6)** — AI mapping, theme engine, flip-card interaction
- **Groq API** — LLM recommendations via `ai.js`

## Project Structure

```text
bingebuddy/
├── index.html          # Main app shell (loads ai.js + main.js)
├── styles.css          # Cinema theme, flip cards, vibe meters, accent variables
├── ai.js               # Groq API: recommendations, vibeScore, whyThisForYou
├── main.js             # UI logic, mood board, flip cards, embedded moviesDB
├── movies-db.js        # Standalone embedded movie data (reference)
├── demo.html / demo.js # Demo variant
└── script.js           # Legacy TMDB script (not used by index.html)
```

## How It Works

```text
User selects mood/genre
        ↓
handleSearch() → reset mood theme → Groq API (ai.js)
        ↓
Map results (vibeScore, whyThisForYou, genres, etc.)
        ↓
detectDominantGenre() → applyMoodBoardTheme()
        ↓
displayMovies() → flip cards with vibe badges + gradient heroes
        ↓
Card click → toggle .flipped → show personalized "Why this for you"
```

## Contributing

Contributions are welcome—issues, pull requests, and suggestions for new moods or UI polish.

## License

This project is licensed under the MIT License.
