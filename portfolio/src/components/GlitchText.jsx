import { useEffect, useRef } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#@$%&'

export default function GlitchText({ text, style = {}, className = '', tag: Tag = 'span' }) {
  const ref = useRef(null)
  const interval = useRef(null)
  const timeout = useRef(null)

  const scramble = () => {
    if (!ref.current) return
    let iteration = 0
    const original = text
    clearInterval(interval.current)
    interval.current = setInterval(() => {
      if (!ref.current) return
      ref.current.textContent = original
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' '
          if (i < iteration) return original[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')
      if (iteration >= original.length) {
        clearInterval(interval.current)
        ref.current.textContent = original
      }
      iteration += 0.4
    }, 30)
  }

  useEffect(() => {
    timeout.current = setTimeout(scramble, 800)
    return () => {
      clearTimeout(timeout.current)
      clearInterval(interval.current)
    }
  }, [text])

  return (
    <Tag
      ref={ref}
      style={style}
      className={className}
      onMouseEnter={scramble}
    >
      {text}
    </Tag>
  )
}
