import { motion, useReducedMotion, useScroll } from 'motion/react'
import styles from './ScrollProgress.module.css'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return null

  return (
    <motion.div
      className={styles.bar}
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  )
}
