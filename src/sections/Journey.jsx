import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react'
import FloatingShapes from '../components/FloatingShapes.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Tilt from '../components/Tilt.jsx'
import { timeline } from '../data/timeline.js'
import styles from './Journey.module.css'

const filters = [
  { id: 'all', label: 'Tout le parcours' },
  { id: 'education', label: 'Formations' },
  { id: 'experience', label: 'Projets & hackathons' },
]

const labels = {
  education: 'Formation',
  experience: 'Projet · Hackathon',
}

export default function Journey() {
  const [filter, setFilter] = useState('all')
  const timelineRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.82', 'end 0.4'],
  })
  const visible = filter === 'all' ? timeline : timeline.filter((item) => item.type === filter)

  return (
    <section id="journey" className={`section ${styles.journey}`}>
      <FloatingShapes variant="journey" />
      <div className="container">
        <div className={styles.head}>
          <SectionHeading
            index="04"
            eyebrow="Experience & education"
            title={
              <>
                Un chemin, <em>plusieurs dimensions.</em>
              </>
            }
            description="Formations, projets académiques, hackathons et projets personnels : une progression construite étape par étape."
          />

          <div className={styles.filters} role="tablist" aria-label="Filtrer le parcours">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`${styles.filter} ${filter === item.id ? styles.activeFilter : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                {filter === item.id && (
                  <motion.span layoutId="journey-filter" className={styles.filterIndicator} />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.ol ref={timelineRef} className={styles.timeline} layout>
          <motion.span
            className={styles.progress}
            style={{ scaleY: reducedMotion ? 1 : scrollYProgress }}
            aria-hidden="true"
          />
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className={styles.item}
              >
                <span className={styles.marker} aria-hidden="true">
                  <i />
                </span>
                <span className={styles.date}>{item.date}</span>
                <Tilt className={styles.card} strength={3}>
                  <span className={styles.type}>{labels[item.type]}</span>
                  {item.event && <span className={styles.event}>{item.event}</span>}
                  <h3>{item.title}</h3>
                  <p className={styles.place}>{item.place}</p>
                  <p className={styles.description}>{item.description}</p>
                </Tilt>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ol>
      </div>
    </section>
  )
}
