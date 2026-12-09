import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import styles from './CustomCursor.module.css'

const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, [role="tab"]'

export default function CustomCursor() {
  const reducedMotion = useReducedMotion()
  const [state, setState] = useState({ mode: 'default', label: '' })
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 360, damping: 30, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 360, damping: 30, mass: 0.35 })

  useEffect(() => {
    if (reducedMotion) return undefined

    const handleMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    const handleOver = (event) => {
      const target = event.target
      if (!target?.closest) return

      const labelled = target.closest('[data-cursor]')
      if (labelled) {
        setState({ mode: 'label', label: labelled.getAttribute('data-cursor') || 'Voir' })
        return
      }

      if (target.closest(interactiveSelector)) {
        setState({ mode: 'link', label: '' })
        return
      }

      setState({ mode: 'default', label: '' })
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerover', handleOver, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
    }
  }, [reducedMotion, x, y])

  if (reducedMotion) return null

  return (
    <>
      <motion.div className={styles.cursor} data-mode={state.mode} style={{ x: springX, y: springY }} aria-hidden="true">
        {state.mode === 'label' && (
          <motion.span
            className={styles.label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.18 }}
          >
            {state.label}
          </motion.span>
        )}
      </motion.div>
      <motion.div className={styles.dot} data-mode={state.mode} style={{ x, y }} aria-hidden="true" />
    </>
  )
}
