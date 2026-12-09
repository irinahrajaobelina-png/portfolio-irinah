import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import FloatingShapes from '../components/FloatingShapes.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { expertiseGroups } from '../data/expertise.js'
import styles from './Expertise.module.css'

export default function Expertise() {
  const [active, setActive] = useState('frontend')

  return (
    <section id="expertise" className={`section ${styles.expertise}`}>
      <FloatingShapes />
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <SectionHeading
            index="02"
            eyebrow="Expertise"
            title={
              <>
                Ce que je sais <em>construire.</em>
              </>
            }
            description="Des bases du web aux environnements de développement, une palette de compétences acquises en formation et mises en pratique sur chaque projet."
          />
          <Reveal delay={0.2}>
            <div className={styles.note}>
              <span>—</span>
              <p>
                Pas de pourcentages arbitraires ici : chaque projet est la meilleure preuve d’une compétence.
              </p>
            </div>
          </Reveal>
        </div>

        <div className={styles.groups}>
          {expertiseGroups.map((group, index) => {
            const Icon = group.icon
            const isOpen = active === group.id

            return (
              <Reveal key={group.id} delay={index * 0.06}>
                <div className={`${styles.group} ${isOpen ? styles.open : ''}`}>
                  <button
                    type="button"
                    className={styles.groupButton}
                    onClick={() => setActive(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.icon}>
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className={styles.groupText}>
                      <strong>{group.title}</strong>
                      <small>{group.caption}</small>
                    </span>
                    <span className={styles.count}>{String(group.skills.length).padStart(2, '0')}</span>
                    <span className={styles.toggle} aria-hidden="true">
                      {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className={styles.panel}
                      >
                        <ul>
                          {group.skills.map((skill, skillIndex) => (
                            <motion.li
                              key={skill}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.08 + skillIndex * 0.05 }}
                            >
                              <span className={styles.skillMark} aria-hidden="true" />
                              {skill}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
