import { motion, AnimatePresence } from "framer-motion";

export default function AmbientGlow({ h1, h2 }) {
  return (
    <AnimatePresence>
      <motion.div
        key={h1}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
        style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          background: `
            radial-gradient(ellipse 60% 35% at 50% 0%, ${h1}22 0%, transparent 70%),
            radial-gradient(ellipse 40% 25% at 80% 80%, ${h2}18 0%, transparent 60%)
          `,
        }}
      />
    </AnimatePresence>
  );
}
