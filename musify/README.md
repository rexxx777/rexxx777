# 🎵 Musify

A premium music streaming UI built with **React + Vite + Framer Motion**.

## Tech Stack
- React 18
- Vite 5
- Framer Motion 11

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
musify/
├── index.html
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   ├── songs.js        # Song & playlist data
    │   └── tokens.js       # Design tokens & grain texture
    ├── hooks/
    │   └── usePlayer.js    # Player state & logic
    ├── utils/
    │   └── fmt.js          # Time formatter
    ├── components/
    │   ├── Disc.jsx         # Spinning vinyl disc
    │   ├── WaveBars.jsx     # Animated equalizer bars
    │   ├── Label.jsx        # Section label
    │   ├── AmbientGlow.jsx  # Background glow effect
    │   ├── SongRow.jsx      # Individual song row
    │   ├── HeroCard.jsx     # Featured song card
    │   ├── PlaylistCard.jsx # Playlist grid card
    │   ├── Player.jsx       # Bottom player bar
    │   ├── Header.jsx       # Top header
    │   └── BottomNav.jsx    # Bottom navigation
    └── pages/
        ├── HomePage.jsx
        ├── SearchPage.jsx
        └── LibraryPage.jsx
```

## Features
- Cinematic dark theme with ambient glow per track
- Animated vinyl disc art
- Framer Motion page transitions
- Live equalizer wave bars
- Fully functional player (play/pause, seek, volume, shuffle, repeat)
- Search by song / artist / genre
- Liked songs library
- Playlist grid
