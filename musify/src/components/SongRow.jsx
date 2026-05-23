import { useState } from "react";
import { motion } from "framer-motion";
import Disc from "./Disc";
import WaveBars from "./WaveBars";
import { T } from "../data/tokens";
import { fmt } from "../utils/fmt";

export default function SongRow({ song, idx, active, playing, onPlay }) {
  const [liked, setLiked] = useState(song.liked);
  const isOn = active?.id === song.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.04, type: "spring", stiffness: 260, damping: 28 }}
      whileHover={{ backgroundColor: "rgba(255,255,255,0.04)" }}
      onClick={() => onPlay(song)}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "10px 12px", borderRadius: 12, cursor: "pointer",
        transition: "background 0.2s",
        background: isOn ? `${song.h1}12` : "transparent",
        border: `1px solid ${isOn ? song.h1 + "30" : "transparent"}`,
      }}
    >
      {/* Index / wave */}
      <div style={{ width: 24, textAlign: "center", flexShrink: 0 }}>
        {isOn && playing
          ? <WaveBars active h1={song.h1} />
          : <span style={{ color: T.hint, fontSize: 12, fontVariantNumeric: "tabular-nums" }}>{idx + 1}</span>}
      </div>

      <Disc h1={song.h1} h2={song.h2} size={42} spin={isOn && playing} />

      {/* Title + artist */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontWeight: 600, fontSize: 13.5, letterSpacing: "-0.01em",
          color: isOn ? song.h1 : T.text,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {song.title}
        </div>
        <div style={{
          fontSize: 11.5, color: T.sub, marginTop: 1,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {song.artist} · {song.album}
        </div>
      </div>

      {/* Play count */}
      <div style={{ fontSize: 11, color: T.hint, flexShrink: 0, fontVariantNumeric: "tabular-nums" }}>
        {song.plays}
      </div>

      {/* Like */}
      <motion.button
        whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.85 }}
        onClick={e => { e.stopPropagation(); setLiked(l => !l); }}
        style={{
          background: "none", border: "none", cursor: "pointer",
          flexShrink: 0, color: liked ? "#f472b6" : T.hint, fontSize: 15, lineHeight: 1,
        }}
      >
        {liked ? "♥" : "♡"}
      </motion.button>

      {/* Duration */}
      <div style={{ fontSize: 11.5, color: T.hint, flexShrink: 0, width: 36, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        {fmt(song.dur)}
      </div>
    </motion.div>
  );
}
