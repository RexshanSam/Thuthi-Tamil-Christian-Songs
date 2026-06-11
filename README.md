# துதி · Thuthi — Tamil Christian Songs

A fast, modern web app for browsing, searching, and presenting Tamil Christian songs. Build a slideshow or export to PowerPoint for projection during worship.

## 📖 About the Project

**Thuthi** ("துதி" — *praise*) is a single-page web application built to make Tamil
Christian worship songs effortless to find and present. Instead of flipping through
printed songbooks or copy-pasting lyrics into slides minutes before a service, a worship
team can search, open, and project any song in seconds — or export a whole set to
PowerPoint ahead of time.

It is built with **React 18 + Vite** and styled with **Tailwind CSS**, giving a clean,
candlelit interface tuned for readable Tamil typography. Song data lives in the app
(including songs imported from PDF songbooks and convention collections), so there's no
backend or login to manage — it just runs.

### What's inside


Live Link-- https://thuthi-tamil-christian-songs.vercel.app/
Everything we built so far:

- **Search & filtering** — instant text search across titles and lyrics (`src/lib/search.js`),
  with category tabs and a sidebar to narrow the list.
- **Categories** — songs grouped into collections such as convention songs and PDF imports
  (`src/data/`).
- **Song detail view** — a focused, large-type reading layout for a single song.
- **Slideshow mode** — full-screen, projector-ready song presentation (`Slideshow.jsx`).
- **PPT Studio** — export selected songs to a `.pptx` PowerPoint file using `pptxgenjs`
  (`src/lib/pptx.js`), so you can prepare a service deck in advance.
- **Theming** — light/dark candlelit themes via the `useTheme` hook.
- **Responsive UI** — components like `Header`, `Sidebar`, `SearchBar`, `CategoryTabs`,
  `SongGrid`, `SongCard`, and `EmptyState` adapt from desktop down to mobile.

## 🎙️ The Voice Orb — Our Signature Feature

> **Sing it, don't type it.** This is the one thing you won't find in other Tamil songbook
> apps.

Most worship apps make you type a song title — awkward in Tamil, and nearly impossible
when you only remember the *tune* or a single line. Thuthi instead ships a **Voice Orb**:
a candlelit microphone button that **listens to you speak or sing in Tamil and finds the
song live as you talk.**

What makes it special:

- 🗣️ **Tamil voice search built-in** — uses the Web Speech API tuned to `ta-IN`
  (Indian Tamil), so you can say or hum a line and the song list filters in real time
  (`src/hooks/useVoiceSearch.js`).
- 🌊 **A living, candlelit "orb"** — not a plain mic icon. While listening it emits
  layered ripple rings and a soft glow, pulsing in time with your voice
  (`src/components/VoiceOrb.jsx`). It appears both as a hero element and inline inside the
  search bar.
- ⚡ **Live interim results** — it doesn't wait for you to finish; partial transcripts
  filter the songs as you speak, then refine to the final match.
- 🧠 **Graceful states** — clear visual feedback for *idle → listening → processing*, plus
  friendly handling when the mic is blocked, missing, or the browser is unsupported
  (e.g. Firefox), so it never leaves the user guessing.

No other Tamil Christian songs app offers a purpose-built, animated **voice-driven** way to
find songs by speaking or singing — that's what sets Thuthi apart.

## ✨ Features

- 🔎 **Search** songs by title or lyrics, with voice search support
- 🗂️ **Categories** to organize songs (convention songs, PDF imports, and more)
- 🎼 **Song detail view** with clean, readable Tamil typography
- 🖥️ **Slideshow mode** for live projection
- 📑 **PPT Studio** — export songs to PowerPoint (`.pptx`)
- 🎨 **Theming** with light/dark support
- 📱 Responsive layout for desktop and mobile

## 🛠️ Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/) — dev server & build
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [pptxgenjs](https://gitbrent.github.io/PptxGenJS/) — PowerPoint export
- [lucide-react](https://lucide.dev/) — icons

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node.js)

### Install

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

The optimized output is written to the `dist/` folder.

### Preview the production build

```bash
npm run preview
```

## 📂 Project Structure

```
.
├── index.html            # App entry HTML
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # Root component
│   ├── components/       # UI components (Header, Sidebar, Slideshow, PptStudio, …)
│   ├── data/             # Song data and categories
│   ├── hooks/            # Custom hooks (useTheme, useVoiceSearch)
│   └── lib/              # Helpers (pptx export, search)
├── public/               # Static assets
├── pdfs/                 # Source PDF songbooks
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 📄 License

This project is for personal and church use. Add a license here if you intend to distribute it.
