import { motion } from "framer-motion";
import { GRAIN } from "../data/tokens";

export default function HeroCard({ song, idx, onPlay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.12, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.025, y: -4 }}
      whileTap={{ scale: 0.975 }}
      onClick={() => onPlay(song)}
      style={{
        position: "relative", minWidth: 200, height: 130,
        borderRadius: 20, overflow: "hidden", cursor: "pointer", flexShrink: 0,
        background: `linear-gradient(145deg, ${song.h1}cc 0%, ${song.h2}99 100%)`,
        border: `1px solid ${song.h1}30`,
        boxShadow: `0 8px 32px ${song.h1}30`,
      }}
    >
      {/* Abstract rings */}
      {[1.6, 1.0, 0.55].map((r, i) => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%",
          border: `1px solid rgba(255,255,255,${0.07 + i * 0.04})`,
          width: r * 130, height: r * 130,
          top: `${50 - r * 50}%`, right: `${-r * 20}%`,
        }} />
      ))}

      {/* Grain */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: GRAIN }} />

      <div style={{ position: "absolute", bottom: 16, left: 18 }}>
        <div style={{
          fontSize: 15, fontWeight: 800, color: "#fff",
          letterSpacing: "-0.02em", lineHeight: 1.2,
        }}>
          {song.title}
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 3 }}>
          {song.artist}
        </div>
      </div>
    </motion.div>
  );
}
