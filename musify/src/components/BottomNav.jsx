import { motion, AnimatePresence } from "framer-motion";
import { T } from "../data/tokens";

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  );
}

function LibraryIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M9 18V5l12-2v13"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="16" r="3"/>
    </svg>
  );
}

const TABS = [
  { key: "home",    label: "Home",    Icon: HomeIcon    },
  { key: "search",  label: "Search",  Icon: SearchIcon  },
  { key: "library", label: "Library", Icon: LibraryIcon },
];

function Tab({ tabKey, label, Icon, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
        background: "none", border: "none", cursor: "pointer", padding: "8px 20px",
        color: active ? T.white : T.hint,
      }}
    >
      <Icon />
      <span style={{
        fontSize: 9.5, fontWeight: 600, letterSpacing: "0.08em",
        textTransform: "uppercase", color: active ? T.white : T.hint,
      }}>
        {label}
      </span>
      <AnimatePresence>
        {active && (
          <motion.div
            layoutId="tab-pill"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            style={{ width: 16, height: 2, borderRadius: 1, background: "#c084fc" }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function BottomNav({ page, setPage }) {
  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 28 }}
      style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 300,
        background: `${T.surface}f8`,
        backdropFilter: "blur(28px) saturate(180%)",
        borderTop: `1px solid ${T.border}`,
        display: "flex", justifyContent: "space-around",
        paddingBottom: "env(safe-area-inset-bottom, 10px)", paddingTop: 2,
      }}
    >
      {TABS.map(({ key, label, Icon }) => (
        <Tab
          key={key} tabKey={key} label={label} Icon={Icon}
          active={page === key}
          onClick={() => setPage(key)}
        />
      ))}
    </motion.nav>
  );
}
