import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const categories = {
  Frontend: [
    { name: 'React', level: 70 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'Framer Motion', level: 80 },
    { name: 'HTML / CSS', level: 90 },
  ],
  Backend: [
    { name: 'Node.js / Express', level: 75 },
    { name: 'REST APIs', level: 70 },
    { name: 'Python (FastAPI)', level: 69 },
    { name: 'Authentication / JWT', level: 70 },
  ],
  Database: [
    { name: 'MongoDB', level: 75 },
  ],
  DevOps: [
    { name: 'Git / GitHub', level: 80 },
    { name: 'AWS (EC2, S3)', level: 65 },
  ],
}

function SkillBar({ name, level, delay }) {
  const { ref, isInView } = useScrollReveal()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginBottom: '1.2rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.05em', color: 'var(--text)' }}>
          {name}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent)' }}>
          {level}%
        </span>
      </div>
      <div style={{ height: '2px', background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ delay: delay + 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100%', background: 'var(--accent)', position: 'absolute', top: 0, left: 0 }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('Frontend')
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="skills" style={{
      padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 6vw, 6rem)',
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem' }}
        >
          <span className="tag" style={{ marginBottom: '1.5rem' }}>02. Skills</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            lineHeight: 0.95,
            marginTop: '1rem',
          }}>
            TECH I<br />
            <span style={{ WebkitTextStroke: '1px var(--muted)', color: 'transparent' }}>WORK WITH</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '3rem', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          {Object.keys(categories).map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              data-cursor
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '12px 24px',
                color: active === cat ? 'var(--accent)' : 'var(--muted)',
                borderBottom: active === cat ? '1px solid var(--accent)' : '1px solid transparent',
                position: 'relative', top: '1px',
                transition: 'all 0.2s',
              }}
              whileHover={{ color: 'var(--text)' }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Skills list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '0 4rem',
            }}
          >
            {categories[active].map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.08} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
