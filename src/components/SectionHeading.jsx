import { motion, useReducedMotion } from 'motion/react'
import AnimatedText from './AnimatedText.jsx'
import Reveal from './Reveal.jsx'
import styles from './SectionHeading.module.css'

export default function SectionHeading({ index, eyebrow, title, description, centered = false }) {
  const reducedMotion = useReducedMotion()

  return (
    <div className={`${styles.heading} ${centered ? styles.centered : ''}`}>
      <Reveal>
        <span className="eyebrow">
          {index} / {eyebrow}
        </span>
      </Reveal>
      <div className={styles.titleMask}>
        <motion.h2
          className={styles.title}
          initial={{ y: reducedMotion ? 0 : '110%' }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h2>
      </div>
      {description && (
        <AnimatedText as="p" text={description} className={styles.description} delay={0.12} />
      )}
    </div>
  )
}
