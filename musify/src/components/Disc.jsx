import { motion } from "framer-motion";
import { T } from "../data/tokens";

export default function Disc({ h1, h2, size = 52, spin = false }) {
  return (
    <motion.div
      animate={spin ? { rotate: 360 } : { rotate: 0 }}
      transition={{ duration: 10, repeat: spin ? Infinity : 0, ease: "linear" }}
      style={{
        width: size, height: size, borderRadius: "50%",
        flexShrink: 0, position: "relative",
        background: `conic-gradient(from 0deg, ${h1}, ${h2}, ${h1})`,
      }}
    >
      {[0.58, 0.34].map((r, i) => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%",
          top: `${(1 - r) / 2 * 100}%`, left: `${(1 - r) / 2 * 100}%`,
          width: `${r * 100}%`, height: `${r * 100}%`,
          background: i === 0 ? T.bg : T.surface,
        }} />
      ))}
    </motion.div>
  );
}
