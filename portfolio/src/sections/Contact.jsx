import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiInstagram, FiArrowUpRight } from 'react-icons/fi'

const socials = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: FiInstagram, label: 'Instagram', href: 'https://instagram.com/suyash_329' },
]

export default function Contact() {
  const { ref, isInView } = useScrollReveal()
  const [copied, setCopied] = useState(false)
  const email = 'suyashs@outlook.com'

  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section id="contact" style={{
      padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 6vw, 6rem) 4rem',
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
    }}>
      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        animate={isInView ? 'show' : 'hidden'}
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        <motion.div variants={item}>
          <span className="tag" style={{ marginBottom: '2rem' }}>04. Contact</span>
        </motion.div>

        {/* Big CTA text */}
        <motion.div variants={item} style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 9vw, 8rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.01em',
          }}>
            LET'S BUILD<br />
            <span style={{ WebkitTextStroke: '1px var(--accent)', color: 'transparent' }}>
              SOMETHING
            </span>
          </h2>
        </motion.div>

        <motion.p variants={item} style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
          color: 'var(--muted)',
          lineHeight: 1.7,
          maxWidth: '560px',
          marginBottom: '3rem',
        }}>
          Koi bhi project ho — freelance, full-time, ya bss bakchodi karni ho —
          inbox open hai. Response jarur dunga aapki ex jaisa nhi hu within 24 hours.
        </motion.p>

        {/* Email button */}
        <motion.div variants={item} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
          <motion.a
            href={`mailto:${email}`}
            data-cursor
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)',
              letterSpacing: '0.06em',
              padding: '16px 32px',
              background: 'var(--accent)',
              color: '#000',
              fontWeight: 700,
            }}
          >
            <FiMail size={16} />
            {email}
            <FiArrowUpRight size={16} />
          </motion.a>

          <motion.button
            data-cursor
            onClick={copyEmail}
            whileHover={{ borderColor: 'var(--text)', color: 'var(--text)' }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '16px 28px',
              border: '1px solid var(--border)',
              color: 'var(--muted)',
              transition: 'all 0.2s',
            }}
          >
            {copied ? '✓ Copied!' : 'Copy Email'}
          </motion.button>
        </motion.div>

        {/* Divider */}
        <motion.div variants={item} style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            {/* Socials */}
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  whileHover={{ color: 'var(--accent)', y: -2 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--muted)', transition: 'color 0.2s',
                  }}
                >
                  <Icon size={15} />
                  {label}
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              letterSpacing: '0.1em', color: 'var(--muted)',
            }}>
              © 2025 · Built with Love by Suyash
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
