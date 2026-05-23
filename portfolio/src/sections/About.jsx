import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { num: '1', label: 'Years Experience' },
  { num: '2', label: 'Projects Shipped' },
  { num: '5+', label: 'Happy Friends' },
  { num: '∞', label: 'Bakchodi' },
]

const marqueeText = ['REACT', 'NODE.JS', 'MONGODB', 'DSA' , 'AWS', 'JAVA' , 'AI' , 'AGENTIC AI']

function Marquee() {
  const repeated = [...marqueeText, ...marqueeText, ...marqueeText]
  return (
    <div style={{ overflow: 'hidden', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '14px 0', margin: '5rem 0' }}>
      <motion.div
        animate={{ x: ['0%', '-33.33%'] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        style={{ display: 'flex', gap: '3rem', width: 'max-content' }}
      >
        {repeated.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
            letterSpacing: '0.12em',
            color: i % 3 === 0 ? 'var(--accent)' : 'var(--muted)',
            whiteSpace: 'nowrap',
          }}>
            {item} <span style={{ color: 'var(--border)', margin: '0 1rem' }}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function About() {
  const { ref, isInView } = useScrollReveal()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section id="about" style={{ padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 6vw, 6rem)' }}>
      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        animate={isInView ? 'show' : 'hidden'}
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        {/* Section label */}
        <motion.div variants={item} style={{ marginBottom: '3rem' }}>
          <span className="tag">01. About</span>
        </motion.div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 'clamp(2rem, 6vw, 6rem)',
          alignItems: 'start',
        }}>
          {/* Left: heading */}
          <motion.div variants={item}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.01em',
            }}>
              I BUILD THINGS<br />
              <span style={{ WebkitTextStroke: '1px var(--accent)', color: 'transparent' }}>
                FOR THE WEB
              </span>
            </h2>
          </motion.div>

          {/* Right: bio */}
          <motion.div variants={item}>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)',
              lineHeight: 1.8,
              color: 'var(--muted)',
              marginBottom: '1.5rem',
            }}>
              Ek Aalsi (Lazy) developer jo clean code aur seamless user experiences banata hai
              aur har project mein shayad 100%  deta hu.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)',
              lineHeight: 1.8,
              color: 'var(--muted)',
            }}>
              Frontend se backend tak, idea se deployment tak — full stack handle karta hu.
              Always learning, always shipping.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={container}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1px',
            marginTop: '4rem',
            border: '1px solid var(--border)',
          }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.num}
              variants={item}
              whileHover={{ background: 'var(--surface)' }}
              style={{
                padding: '2rem 1.5rem',
                borderRight: '1px solid var(--border)',
                transition: 'background 0.2s',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: 'var(--accent)',
                lineHeight: 1,
                marginBottom: '0.5rem',
              }}>{stat.num}</div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <Marquee />
    </section>
  )
}
