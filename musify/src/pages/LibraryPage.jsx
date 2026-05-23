import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SongRow from "../components/SongRow";
import PlaylistCard from "../components/PlaylistCard";
import { T } from "../data/tokens";

export default function LibraryPage({ songs, playlists, active, playing, onPlay }) {
  const [tab, setTab] = useState("liked");
  const liked = songs.filter(s => s.liked);

  return (
    <div>
      {/* Tab pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
        {[["liked", "Liked"], ["playlists", "Playlists"]].map(([k, l]) => (
          <motion.button
            key={k}
            onClick={() => setTab(k)}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "7px 18px", borderRadius: 20,
              border: `1px solid ${tab === k ? T.borderHi : T.border}`,
              background: tab === k ? "rgba(255,255,255,0.08)" : "transparent",
              color: tab === k ? T.text : T.hint,
              fontWeight: 600, fontSize: 12.5, cursor: "pointer",
              letterSpacing: "0.01em", fontFamily: "inherit",
            }}
          >
            {l}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "liked" ? (
          <motion.div key="liked"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {liked.length === 0 ? (
              <div style={{ color: T.hint, fontSize: 14, padding: "40px 0", textAlign: "center" }}>
                No liked songs yet.
              </div>
            ) : (
              liked.map((s, i) => (
                <SongRow key={s.id} song={s} idx={i} active={active} playing={playing} onPlay={onPlay} />
              ))
            )}
          </motion.div>
        ) : (
          <motion.div key="pl"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {playlists.map((pl, i) => (
              <PlaylistCard key={pl.id} pl={pl} idx={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
