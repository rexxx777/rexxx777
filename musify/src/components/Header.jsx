import { motion, AnimatePresence } from "framer-motion";
import WaveBars from "./WaveBars";
import { T } from "../data/tokens";

function LogoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
      <path d="M9 18V5l12-2v13"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="16" r="3"/>
    </svg>
  );
}

export default function Header({ active, playing }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 26 }}
      style={{
        position: "sticky", top: 0, zIndex: 100,
        background: `${T.bg}cc`,
        backdropFilter: "blur(24px) saturate(160%)",
        borderBottom: `1px solid ${T.border}`,
        padding: "16px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: "linear-gradient(135deg,#c084fc,#818cf8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 0 20px #c084fc55",
        }}>
          <LogoIcon />
        </div>
        <span style={{
          fontWeight: 800, fontSize: 20,
          letterSpacing: "-0.04em", color: T.white,
        }}>
          musify
        </span>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Now-playing chip */}
        <AnimatePresence>
          {active && playing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "rgba(192,132,252,0.12)",
                border: "1px solid rgba(192,132,252,0.25)",
                borderRadius: 20, padding: "5px 12px 5px 10px",
              }}
            >
              <WaveBars active h1={active.h1} />
              <span style={{
                fontSize: 11.5, fontWeight: 600, color: "#c084fc",
                maxWidth: 100, overflow: "hidden",
                textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                {active.title}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Avatar */}
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "linear-gradient(135deg,#c084fc,#818cf8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer",
        }}>
          M
        </div>
      </div>
    </motion.header>
  );
}
