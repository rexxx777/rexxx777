import { useState } from "react";
import { motion } from "framer-motion";
import SongRow from "../components/SongRow";
import Label from "../components/Label";
import { T } from "../data/tokens";
import { GENRE_COLORS } from "../data/songs";

function SearchIcon() {
  return (
    <svg style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}
      width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke={T.hint} strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  );
}

export default function SearchPage({ songs, active, playing, onPlay }) {
  const [q, setQ] = useState("");

  const results = q
    ? songs.filter(s =>
        [s.title, s.artist, s.album, s.g].some(f =>
          f.toLowerCase().includes(q.toLowerCase())
        )
      )
    : [];

  const genres = [...new Set(songs.map(s => s.g))];

  return (
    <div>
      {/* Search input */}
      <div style={{ position: "relative", marginBottom: 24 }}>
        <SearchIcon />
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Artists, songs, genres…"
          style={{
            width: "100%", padding: "13px 16px 13px 42px",
            borderRadius: 14, background: T.glass,
            border: `1px solid ${T.border}`, color: T.text,
            fontSize: 14, outline: "none", boxSizing: "border-box",
            fontFamily: "inherit", letterSpacing: "-0.01em",
          }}
        />
      </div>

      {!q ? (
        <>
          <Label>Browse by genre</Label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {genres.map((g, i) => {
              const [c1, c2] = GENRE_COLORS[g] || ["#818cf8", "#c084fc"];
              return (
                <motion.div
                  key={g}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setQ(g)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  style={{
                    height: 68, borderRadius: 14, cursor: "pointer",
                    background: `linear-gradient(135deg, ${c1}55, ${c2}33)`,
                    border: `1px solid ${c1}30`,
                    display: "flex", alignItems: "center", padding: "0 18px",
                    fontWeight: 700, fontSize: 13, color: T.text, letterSpacing: "-0.01em",
                  }}
                >
                  {g}
                </motion.div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <Label>{results.length} results for "{q}"</Label>
          {results.length === 0 ? (
            <div style={{ color: T.hint, fontSize: 14, textAlign: "center", padding: "40px 0" }}>
              Nothing found.
            </div>
          ) : (
            results.map((s, i) => (
              <SongRow key={s.id} song={s} idx={i} active={active} playing={playing} onPlay={onPlay} />
            ))
          )}
        </>
      )}
    </div>
  );
}
