import { motion } from 'motion/react'
import AnimatedText from '../components/AnimatedText.jsx'
import FloatingShapes from '../components/FloatingShapes.jsx'
import Parallax from '../components/Parallax.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Tilt from '../components/Tilt.jsx'
import { profile } from '../data/profile.js'
import styles from './About.module.css'

const stats = [
  { value: '06', label: 'Projets présentés' },
  { value: '03', label: 'Langues parlées' },
  { value: '01', label: 'Objectif : un stage' },
]

const steps = [
  { year: '2025', label: 'Licence 1 · SIO' },
  { year: '2026', label: 'Licence 2 · SIO' },
  { year: 'Auj.', label: 'Licence 3 · Génie Logiciel' },
]

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <FloatingShapes variant="about" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <SectionHeading
            index="01"
            eyebrow="About me"
            title={
              <>
                Un peu de moi,
                <br />
                <em>beaucoup de créativité.</em>
              </>
            }
          />

          <AnimatedText as="p" text={profile.introduction} className={styles.lead} />
          <AnimatedText as="p" text={profile.philosophy} className={styles.body} delay={0.08} />

          <Reveal delay={0.22}>
            <dl className={styles.stats}>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.28}>
            <div className={styles.languages}>
              <span className="eyebrow">Langues</span>
              <ul>
                {profile.languages.map((language) => (
                  <li key={language.name}>
                    <strong>{language.name}</strong>
                    <span>{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className={styles.visualColumn}>
          <Reveal delay={0.12}>
            <Parallax speed={24}>
              <div className={styles.imageWrap} data-cursor="Le portrait">
                <img
                  src="/images/iri.jpeg"
                  alt="Portrait de Rajaobelina Yuan Irinah"
                  loading="lazy"
                />
                <span className={styles.imageLabel}>Antananarivo · MG</span>
              </div>
            </Parallax>
          </Reveal>

          <Reveal delay={0.2}>
            <Tilt className={styles.pathCard} strength={4}>
              <span className="eyebrow">Parcours universitaire</span>
              <ol>
                {steps.map((step, index) => (
                  <li key={step.year}>
                    <span className={styles.stepIndex}>0{index + 1}</span>
                    <strong>{step.year}</strong>
                    <span>{step.label}</span>
                  </li>
                ))}
              </ol>
            </Tilt>
          </Reveal>

          <motion.span
            className={styles.floatingOrb}
            animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  )
}
