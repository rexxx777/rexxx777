import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import GlitchText from '../components/GlitchText'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(6rem, 12vh, 10rem) clamp(1.5rem, 6vw, 6rem) 4rem',
        position: 'relative',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(30,30,42,0.4) 1px, transparent 1px),
          linear-gradient(90deg, rgba(30,30,42,0.4) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
      }} />

      {/* Accent blob */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '20%', right: '10%',
          width: 'clamp(200px, 30vw, 420px)',
          height: 'clamp(200px, 30vw, 420px)',
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
          borderRadius: '50%', filter: 'blur(60px)', zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px' }}>
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}
        >
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{
              display: 'inline-block', width: 8, height: 8,
              borderRadius: '50%', background: 'var(--accent3)',
            }}
          />
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)',
          }}>
            Available for work · India
          </span>
        </motion.div>

        {/* Main heading */}
        <div style={{ overflow: 'hidden', marginBottom: '0.3rem' }}>
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlitchText
              text="SUYASH SHARMA"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.5rem, 11vw, 10rem)',
                lineHeight: 0.9,
                letterSpacing: '-0.01em',
                color: 'var(--text)',
                display: 'block',
              }}
            />
          </motion.div>
        </div>

        <div style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 11vw, 10rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.01em',
              WebkitTextStroke: '1px var(--accent)',
              color: 'transparent',
              display: 'block',
            }}>
              DEVELOPER
            </span>
          </motion.div>
        </div>

        {/* Type animation subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.85rem, 1.8vw, 1.1rem)',
            color: 'var(--accent2)',
            marginBottom: '3rem',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}
        >
          <span style={{ color: 'var(--muted)' }}>$ </span>
          <TypeAnimation
            sequence={[
              'Exploring Agentic AI Systems', 2000,
              'Learning Java + DSA', 2000,
              'Full Stack Developer', 2000,
              'Open to freelance & full-time', 2000,
            ]}
            speed={55}
            repeat={Infinity}
          />
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            style={{ color: 'var(--accent)' }}
          >█</motion.span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <motion.button
            data-cursor
            whileHover={{ scale: 1.03, background: 'var(--accent)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '14px 32px',
              background: 'var(--accent)',
              color: '#000',
              fontWeight: 700,
              transition: 'all 0.2s',
            }}
          >
            View Projects →
          </motion.button>
          <motion.button
            data-cursor
            whileHover={{ scale: 1.03, borderColor: 'var(--text)', color: 'var(--text)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '14px 32px',
              border: '1px solid var(--border)',
              color: 'var(--muted)',
              transition: 'all 0.2s',
            }}
          >
            Get in Touch
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: 'absolute', bottom: '-8rem', left: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            style={{
              width: 1, height: 60,
              background: 'linear-gradient(to bottom, var(--accent), transparent)',
            }}
          />
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)', writingMode: 'vertical-rl',
          }}>Scroll</span>
        </motion.div>
      </div>
    </section>
  )
}
