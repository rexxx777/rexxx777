import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 })
  const trailX = useSpring(cursorX, { stiffness: 120, damping: 25 })
  const trailY = useSpring(cursorY, { stiffness: 120, damping: 25 })
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    const down = () => setClicked(true)
    const up = () => setClicked(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    const hover = () => setHovered(true)
    const unhover = () => setHovered(false)
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', hover)
      el.addEventListener('mouseleave', unhover)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  return (
    <>
      {/* Main dot */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999,
          x: springX, y: springY,
          translateX: '-50%', translateY: '-50%',
        }}
        animate={{
          width: hovered ? 40 : clicked ? 8 : 10,
          height: hovered ? 40 : clicked ? 8 : 10,
          background: hovered ? 'transparent' : 'var(--accent)',
          border: hovered ? '1.5px solid var(--accent)' : '0px solid transparent',
          borderRadius: '50%',
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Trail ring */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9998,
          x: trailX, y: trailY,
          translateX: '-50%', translateY: '-50%',
          width: 36, height: 36,
          border: '1px solid rgba(255,60,0,0.25)',
          borderRadius: '50%',
        }}
      />
    </>
  )
}
