import { motion } from "framer-motion";
import Disc from "./Disc";
import { T } from "../data/tokens";
import { fmt } from "../utils/fmt";

function IconBtn({ children, onClick, active, size = 16 }) {
  return (
    <motion.button
      whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.85 }}
      onClick={onClick}
      style={{
        background: "none", border: "none", cursor: "pointer",
        fontSize: size, color: active ? "#c084fc" : T.sub,
        lineHeight: 1, padding: 6,
      }}
    >
      {children}
    </motion.button>
  );
}

function VolumeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke={T.hint} strokeWidth="2" strokeLinecap="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
    </svg>
  );
}

export default function Player({
  song, playing, progress, volume,
  shuffle, repeat,
  onToggle, onSeek, onNext, onPrev,
  onVolume, onShuffle, onRepeat,
}) {
  if (!song) return null;
  const pct = Math.min(100, Math.max(0, progress));

  return (
    <motion.div
      initial={{ y: 120 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 30 }}
      style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
        background: `${T.surface}f2`,
        backdropFilter: "blur(32px) saturate(180%)",
        borderTop: `1px solid ${T.border}`,
      }}
    >
      {/* Progress bar flush top */}
      <div
        style={{ height: 2, background: "rgba(255,255,255,0.06)", cursor: "pointer" }}
        onClick={e => {
          const r = e.currentTarget.getBoundingClientRect();
          onSeek(((e.clientX - r.left) / r.width) * 100);
        }}
      >
        <motion.div style={{
          height: "100%", width: `${pct}%`,
          background: `linear-gradient(90deg, ${song.h1}, ${song.h2})`,
        }} />
      </div>

      <div style={{ padding: "12px 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Track info + controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Disc h1={song.h1} h2={song.h2} size={46} spin={playing} />

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontWeight: 700, fontSize: 14, color: T.text,
              letterSpacing: "-0.02em",
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>
              {song.title}
            </div>
            <div style={{ fontSize: 12, color: T.sub, marginTop: 1 }}>{song.artist}</div>
          </div>

          {/* Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <IconBtn onClick={onShuffle} active={shuffle} size={15}>⇄</IconBtn>
            <IconBtn onClick={onPrev} size={20}>⏮</IconBtn>

            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
              onClick={onToggle}
              style={{
                width: 46, height: 46, borderRadius: "50%",
                border: "none", cursor: "pointer",
                background: `linear-gradient(135deg, ${song.h1}, ${song.h2})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, fontSize: 18,
                boxShadow: `0 0 24px ${song.h1}60`,
              }}
            >
              {playing ? "⏸" : "▶"}
            </motion.button>

            <IconBtn onClick={onNext} size={20}>⏭</IconBtn>
            <IconBtn onClick={onRepeat} active={repeat > 0} size={15}>
              {repeat === 2 ? "↺" : "↻"}
            </IconBtn>
          </div>
        </div>

        {/* Time + volume */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 10.5, color: T.hint, fontVariantNumeric: "tabular-nums", minWidth: 30, textAlign: "right" }}>
            {fmt(pct * song.dur / 100)}
          </span>
          <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,0.06)" }} />
          <span style={{ fontSize: 10.5, color: T.hint, fontVariantNumeric: "tabular-nums", minWidth: 30 }}>
            {fmt(song.dur)}
          </span>
          <VolumeIcon />
          <input
            type="range" min={0} max={100} value={volume}
            onChange={e => onVolume(+e.target.value)}
            style={{ width: 72, accentColor: song.h1, cursor: "pointer" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
