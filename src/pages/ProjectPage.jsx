import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, CalendarDays, Images, UserRound } from 'lucide-react'
import { useParams } from 'react-router-dom'
import AnimatedText from '../components/AnimatedText.jsx'
import FloatingShapes from '../components/FloatingShapes.jsx'
import Parallax from '../components/Parallax.jsx'
import ProjectGallery from '../components/ProjectGallery.jsx'
import SmartLink from '../components/SmartLink.jsx'
import { findProject, projects } from '../data/projects.js'
import NotFoundPage from './NotFoundPage.jsx'
import styles from './ProjectPage.module.css'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  const reducedMotion = useReducedMotion()
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryKey, setGalleryKey] = useState(0)

  const openGallery = () => {
    setGalleryOpen(true)
    setGalleryKey((value) => value + 1)
  }

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Rajaobelina Yuan Irinah`
    }
  }, [project])

  if (!project) return <NotFoundPage />

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(currentIndex + 1) % projects.length]

  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <FloatingShapes variant="project" />
        <div className="container">
          <SmartLink to="/#work" className={styles.back}>
            <ArrowLeft size={16} aria-hidden="true" /> Toutes les études de cas
          </SmartLink>

          <div className={styles.heroGrid}>
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">
                {project.number} / {project.category}
              </span>
              <h1>{project.title}</h1>
              <AnimatedText as="p" text={project.summary} className={styles.summary} amount={0.5} />

              <dl className={styles.meta}>
                <div>
                  <dt>
                    <UserRound size={15} aria-hidden="true" /> Rôle
                  </dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>
                    <CalendarDays size={15} aria-hidden="true" /> Date
                  </dt>
                  <dd>{project.date}</dd>
                </div>
              </dl>
            </motion.div>

            <motion.div
              className={`${styles.heroVisual} ${!project.art ? styles.heroVisualEmpty : ''}`}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Parallax speed={18} scale={1.05} className={styles.heroParallax}>
                {project.art ? (
                  project.gallery?.length > 0 ? (
                    <button
                      type="button"
                      className={styles.visualButton}
                      data-cursor="Ouvrir la galerie"
                      onClick={openGallery}
                      aria-label={`Ouvrir la galerie du projet ${project.title}`}
                    >
                      <img src={project.art} alt={`Aperçu du projet : ${project.title}`} />
                      <span className={styles.visualHint}>
                        <Images size={16} aria-hidden="true" />
                        Voir la galerie ({project.gallery.length})
                      </span>
                    </button>
                  ) : (
                    <img src={project.art} alt={`Aperçu du projet : ${project.title}`} />
                  )
                ) : (
                  <div className={styles.heroPlaceholder}>
                    <p className={styles.heroPlaceholderEyebrow}>{project.type || project.category}</p>
                    <p className={styles.heroPlaceholderTitle}>{project.title}</p>
                  </div>
                )}
              </Parallax>
            </motion.div>
          </div>
        </div>
      </header>

      <section className={styles.body}>
        <div className={`container ${styles.bodyGrid}`}>
          <div className={styles.sectionBlock}>
            <span className="eyebrow">Contexte</span>
            <p>{project.context}</p>
          </div>

          <div className={styles.sectionBlock}>
            <span className="eyebrow">Périmètre</span>
            <ul className={styles.focusList}>
              {project.focus.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: reducedMotion ? 0 : -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className={styles.sectionBlock}>
            <span className="eyebrow">Repères</span>
            <p className={styles.typeLine}>
              <span className={styles.typeLabel}>Type de projet</span>
              {project.type || project.category}
            </p>
            {project.stack?.length > 0 && (
              <p className={styles.stackLine}>
                <span className={styles.typeLabel}>Technologies</span>
                {project.stack.join(' · ')}
              </p>
            )}
            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {project.gallery?.length > 0 ? (
              <button type="button" className={styles.galleryLink} onClick={openGallery}>
                <Images size={16} aria-hidden="true" />
                Voir les captures du projet
              </button>
            ) : (
              <p className={styles.disclaimer}>
                Les liens externes et technologies spécifiques pourront être ajoutés ici dès qu’ils seront
                confirmés.
              </p>
            )}
          </div>
        </div>
      </section>

      <SmartLink to={`/projets/${next.slug}`} className={styles.next}>
        <div className="container">
          <span className="eyebrow">Étude de cas suivante</span>
          <div className={styles.nextRow}>
            <h2>{next.title}</h2>
            <ArrowUpRight size={38} aria-hidden="true" />
          </div>
          <span className={styles.nextMeta}>
            {next.number} · {next.role} · {next.date}
          </span>
        </div>
      </SmartLink>

      <ProjectGallery key={galleryKey} project={galleryOpen ? project : null} onClose={() => setGalleryOpen(false)} />
    </article>
  )
}
