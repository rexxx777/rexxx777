import { motion } from "framer-motion";
import { T } from "../data/tokens";

function MusicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <path d="M9 18V5l12-2v13"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="16" r="3"/>
    </svg>
  );
}

export default function PlaylistCard({ pl, idx }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.06, type: "spring", stiffness: 240 }}
      whileHover={{ scale: 1.03, y: -3 }}
      whileTap={{ scale: 0.97 }}
      style={{
        borderRadius: 16, border: `1px solid ${T.border}`,
        background: T.glass, padding: "16px 18px",
        cursor: "pointer", display: "flex", flexDirection: "column", gap: 10,
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: `linear-gradient(135deg, ${pl.h1}, ${pl.h2})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: `0 4px 16px ${pl.h1}50`,
      }}>
        <MusicIcon />
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 13, color: T.text, letterSpacing: "-0.01em" }}>
          {pl.name}
        </div>
        <div style={{ fontSize: 11, color: T.hint, marginTop: 2 }}>
          {pl.count} tracks
        </div>
      </div>
    </motion.div>
  );
}
