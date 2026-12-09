import { motion, useReducedMotion } from 'motion/react'
import FloatingShapes from '../components/FloatingShapes.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Tilt from '../components/Tilt.jsx'
import { interests } from '../data/interests.js'
import styles from './Beyond.module.css'

export default function Beyond() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="beyond" className={`section ${styles.beyond}`}>
      <FloatingShapes variant="beyond" />
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Beyond code"
          title={
            <>
              La créativité ne <em>s’arrête pas</em> au code.
            </>
          }
          description="Crochet, gymnastique, natation : trois pratiques qui nourrissent la patience, la précision et le sens du mouvement."
          centered
        />

        <div className={styles.row}>
          {interests.map((interest, index) => (
            <motion.article
              key={interest.id}
              className={`${styles.card} ${styles[interest.id]}`}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reducedMotion ? 0 : 0.7, delay: index * 0.1 }}
              whileHover={reducedMotion ? undefined : { y: -6 }}
            >
              <Tilt strength={4}>
                <div className={styles.art}>
                  <img src={interest.art} alt={`Illustration : ${interest.title}`} loading="lazy" />
                </div>
                <div className={styles.text}>
                  <span className="mono">{interest.number} / Hors code</span>
                  <h3>{interest.title}</h3>
                  <p>{interest.text}</p>
                </div>
              </Tilt>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
