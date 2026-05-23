import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(1.5rem, 5vw, 4rem)',
        height: '64px',
        background: scrolled ? 'rgba(6,6,8,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <motion.div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.6rem',
          letterSpacing: '0.08em',
          color: 'var(--text)',
        }}
        whileHover={{ color: 'var(--accent)' }}
        transition={{ duration: 0.2 }}
        data-cursor
      >
        SUYASH<span style={{ color: 'var(--accent)' }}>.</span>
      </motion.div>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2.5rem' }} className="desktop-nav">
        {links.map((link, i) => (
          <motion.button
            key={link}
            onClick={() => scrollTo(link)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.08 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              background: 'none',
              border: 'none',
              padding: '4px 0',
              position: 'relative',
            }}
            whileHover={{ color: 'var(--text)' }}
            data-cursor
          >
            <span style={{ color: 'var(--accent)', marginRight: '4px' }}>0{i + 1}.</span>
            {link}
          </motion.button>
        ))}
      </div>

      {/* Mobile burger */}
      <motion.button
        onClick={() => setOpen(!open)}
        style={{ display: 'none', flexDirection: 'column', gap: '5px' }}
        className="mobile-menu-btn"
        data-cursor
      >
        {[0, 1, 2].map(i => (
          <motion.span
            key={i}
            style={{
              display: 'block', width: '24px', height: '1.5px',
              background: 'var(--text)',
            }}
            animate={
              open
                ? i === 1 ? { opacity: 0 }
                  : i === 0 ? { rotate: 45, y: 6.5 }
                  : { rotate: -45, y: -6.5 }
                : { rotate: 0, y: 0, opacity: 1 }
            }
          />
        ))}
      </motion.button>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute', top: '64px', left: 0, right: 0,
              background: 'rgba(6,6,8,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
              padding: '2rem',
              display: 'flex', flexDirection: 'column', gap: '1.5rem',
            }}
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                onClick={() => scrollTo(link)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  letterSpacing: '0.08em',
                  color: 'var(--text)',
                  textAlign: 'left',
                }}
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
