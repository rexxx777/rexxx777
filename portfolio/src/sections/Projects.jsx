import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const projects = [
  {
    num: '01',
    title: 'Mini Social',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Tailwind'],
    desc: 'Full-stack social media platform with authentication, post creation, profile pages, and modern responsive UI.',
    link: '#',
    color: 'var(--accent)',
  },
  {
    num: '02',
    title: 'Puhcbot',
    tech: ['Python', 'AI', 'Streamlit', 'OpenAI API'],
    desc: 'Intelligent college automation chatbot built for handling student queries, academic assistance, and smart interactions.',
    link: '#',
    color: 'var(--accent2)',
  },
  {
    num: '03',
    title: 'YouTube AI Analyzer',
    tech: ['Python', 'Agno', 'AI Agents', 'Streamlit'],
    desc: 'AI-powered YouTube analyzer that extracts insights, summarizes videos, and automates intelligent content analysis.',
    link: '#',
    color: 'var(--accent3)',
  },
  {
    num: '04',
    title: 'Portfolio Website',
    tech: ['React', 'Framer Motion', 'Tailwind'],
    desc: 'Modern animated developer portfolio with smooth transitions, interactive sections, and premium UI design.',
    link: '#',
    color: '#ff6ef7',
  },
]

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor
      style={{
        borderTop: `1px solid ${hovered ? project.color : 'var(--border)'}`,
        padding: '2.5rem 0',
        cursor: 'pointer',
        transition: 'border-color 0.3s',
      }}
    >
      <a href={project.link} target="_blank" rel="noopener noreferrer"
        style={{ display: 'block', textDecoration: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem' }}>
          <div style={{ flex: 1 }}>
            {/* Number + title row */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.5rem', marginBottom: '1rem' }}>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                color: project.color, letterSpacing: '0.1em',
              }}>{project.num}</span>
              <motion.h3
                animate={{ x: hovered ? 8 : 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
                  letterSpacing: '0.01em',
                  color: hovered ? project.color : 'var(--text)',
                  transition: 'color 0.3s',
                }}
              >
                {project.title}
              </motion.h3>
            </div>

            {/* Description */}
            <motion.p
              animate={{ opacity: hovered ? 1 : 0.5 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.85rem, 1.4vw, 1rem)',
                lineHeight: 1.7,
                color: 'var(--muted)',
                maxWidth: '560px',
                marginBottom: '1.2rem',
              }}
            >
              {project.desc}
            </motion.p>

            {/* Tech tags */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {project.tech.map(t => (
                <span key={t} style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '3px 10px',
                  border: `1px solid ${hovered ? project.color : 'var(--border)'}`,
                  color: hovered ? project.color : 'var(--muted)',
                  transition: 'all 0.3s',
                }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <motion.div
            animate={{ x: hovered ? 0 : -10, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: project.color,
              alignSelf: 'center',
              flexShrink: 0,
            }}
          >
            →
          </motion.div>
        </div>
      </a>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="projects" style={{
      padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 6vw, 6rem)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}
        >
          <div>
            <span className="tag" style={{ marginBottom: '1.5rem' }}>03. Projects</span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.95,
              marginTop: '1rem',
            }}>
              SELECTED<br />
              <span style={{ WebkitTextStroke: '1px var(--muted)', color: 'transparent' }}>WORK</span>
            </h2>
          </div>
          <a href="https://github.com/rexxx777" target="_blank" rel="noopener noreferrer" data-cursor
            style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--muted)', borderBottom: '1px solid var(--border)',
              paddingBottom: '2px', transition: 'color 0.2s',
            }}
          >
            All repos on GitHub →
          </a>
        </motion.div>

        {/* Projects list */}
        <div style={{ borderBottom: '1px solid var(--border)' }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.num} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
