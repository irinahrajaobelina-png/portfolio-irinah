import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import styles from './Intro.module.css'

const letters = 'RAJAOBELINA YUAN IRINAH'.split('')

export default function Intro() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem('soft-dimension-intro') !== 'seen'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!visible) return undefined

    const finish = () => {
      try {
        window.sessionStorage.setItem('soft-dimension-intro', 'seen')
      } catch {
        setVisible(false)
      }
      setVisible(false)
    }

    if (reducedMotion) {
      finish()
      return undefined
    }

    const timer = window.setTimeout(finish, 1900)
    return () => window.clearTimeout(timer)
  }, [visible, reducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeInOut' }}
        >
          <button type="button" className={styles.skip} onClick={() => setVisible(false)}>
            Passer l’introduction
          </button>
          <div className={styles.inner}>
            <span className={styles.kicker}>The Soft Dimension — A Digital Journey</span>
            <p className={styles.name} aria-label="Rajaobelina Yuan Irinah">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 26, rotateX: -45 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.1 + index * 0.035, duration: 0.6 }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </p>
            <div className={styles.orbit} aria-hidden="true">
              <span className={styles.orbitOne} />
              <span className={styles.orbitTwo} />
              <span className={styles.orbitThree} />
            </div>
            <div className={styles.loader} aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className={styles.status}>Ouverture de l’expérience</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
