# 🚀 Quick Start Guide

## Step 1: Get a Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Create a free account and generate an API key
3. Open `ai.js` in any text editor
4. Replace the existing key value with your own:
   ```js
   const GROQ_API_KEY = "your_groq_api_key_here";
   ```
5. Save the file

## Step 2: Install & Run

```bash
npm install
npm run dev
```

The app opens automatically at **http://localhost:3000**.

> If port 3000 is busy, Vite picks the next available port — check the terminal output.

## Step 3: Use the App

1. **Select Your Mood**: Happy, Sad, Excited, Relaxed, Mysterious, or Romantic
2. **Or Pick a Genre**: Action, Comedy, Drama, Horror, Romance, Sci-Fi, Thriller, or Animation
3. **Click "Get Recommendations"** — AI curates 5 movies for you
4. **Click any card** to flip it and read why that movie matches your vibe

---

## 🎭 Just Want to Preview? (No Setup)

**Option A** — Double-click `index.html` to open directly in your browser.
- The page loads and works, but AI is disabled (browser security blocks API calls from local files).
- You'll see **offline movie picks** from the embedded database instead.

**Option B** — Open `demo.html` for a standalone demo variant (no API key needed).

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| "AI unavailable — offline picks" toast | Make sure you're running `npm run dev`, not opening `index.html` directly |
| API key errors | Verify your key at [console.groq.com](https://console.groq.com) and re-paste it in `ai.js` |
| `npm install` fails | Make sure [Node.js](https://nodejs.org/) (v18+) is installed |
| Port already in use | Vite auto-selects the next port — check terminal output |

---

**Ready to discover your next favorite movie? 🍿**