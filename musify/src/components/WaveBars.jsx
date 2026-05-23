import { motion } from "framer-motion";

export default function WaveBars({ active, h1 = "#c084fc" }) {
  return (
    <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 16 }}>
      {[0, 1, 2, 3].map(i => (
        <motion.div
          key={i}
          style={{ width: 2.5, borderRadius: 2, background: h1, originY: 1 }}
          animate={active ? { scaleY: [0.3, 1, 0.5, 0.9, 0.3] } : { scaleY: 0.25 }}
          transition={{
            duration: 0.7 + i * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
          initial={{ height: 16 }}
        />
      ))}
    </div>
  );
}
