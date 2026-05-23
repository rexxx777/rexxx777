import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Header      from "./components/Header";
import BottomNav   from "./components/BottomNav";
import Player      from "./components/Player";
import AmbientGlow from "./components/AmbientGlow";

import HomePage    from "./pages/HomePage";
import SearchPage  from "./pages/SearchPage";
import LibraryPage from "./pages/LibraryPage";

import { usePlayer } from "./hooks/usePlayer";
import { PLAYLISTS } from "./data/songs";
import { T, GRAIN }  from "./data/tokens";

const PAGE_TITLES = {
  home:    null,
  search:  "Search",
  library: "Your Library",
};

export default function App() {
  const [page, setPage] = useState("home");

  const {
    songs, active, playing, progress, volume, shuffle, repeat,
    play, handleNext, handlePrev,
    togglePlay, toggleShuffle, toggleRepeat,
    setProgress, setVolume,
  } = usePlayer();

  // Rough height for player (≈110px) + bottom nav (≈72px) + buffer
  const BOTTOM_OFFSET = 210;

  return (
    <div style={{
      background: T.bg, minHeight: "100vh",
      fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
      color: T.text, position: "relative", overflowX: "hidden",
    }}>
      {/* Ambient background glow */}
      {active && <AmbientGlow h1={active.h1} h2={active.h2} />}

      {/* Film grain */}
      <div style={{
        position: "fixed", inset: 0,
        backgroundImage: GRAIN, pointerEvents: "none",
        zIndex: 0, opacity: 0.6,
      }} />

      <Header active={active} playing={playing} />

      {/* Main content */}
      <main style={{
        position: "relative", zIndex: 1,
        padding: "24px 16px",
        paddingBottom: BOTTOM_OFFSET,
        maxWidth: 700, margin: "0 auto",
      }}>

        {/* Page heading */}
        <AnimatePresence mode="wait">
          {page === "home" ? (
            <motion.div key="greeting"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ marginBottom: 28 }}>
              <div style={{
                fontSize: 11, color: T.hint, letterSpacing: "0.06em",
                textTransform: "uppercase", marginBottom: 4,
              }}>
                Good evening
              </div>
              <h1 style={{
                fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em",
                color: T.white, lineHeight: 1.15,
              }}>
                What are you<br />feeling today?
              </h1>
            </motion.div>
          ) : (
            <motion.h1
              key={page + "-title"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              style={{
                fontSize: 24, fontWeight: 800, letterSpacing: "-0.04em",
                color: T.white, marginBottom: 22,
              }}
            >
              {PAGE_TITLES[page]}
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Page body */}
        <AnimatePresence mode="wait">
          {page === "home" && (
            <motion.div key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}>
              <HomePage
                songs={songs} active={active} playing={playing} onPlay={play} />
            </motion.div>
          )}

          {page === "search" && (
            <motion.div key="search"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}>
              <SearchPage
                songs={songs} active={active} playing={playing} onPlay={play} />
            </motion.div>
          )}

          {page === "library" && (
            <motion.div key="library"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}>
              <LibraryPage
                songs={songs} playlists={PLAYLISTS}
                active={active} playing={playing} onPlay={play} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Player */}
      <Player
        song={active} playing={playing} progress={progress} volume={volume}
        shuffle={shuffle} repeat={repeat}
        onToggle={togglePlay}
        onSeek={setProgress}
        onNext={handleNext}
        onPrev={handlePrev}
        onVolume={setVolume}
        onShuffle={toggleShuffle}
        onRepeat={toggleRepeat}
      />

      {/* Bottom Nav — renders on top of player */}
      <BottomNav page={page} setPage={setPage} />
    </div>
  );
}
