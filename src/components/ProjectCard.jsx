import { useEffect } from 'react'
import { ArrowUpRight, Images } from 'lucide-react'
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import SmartLink from './SmartLink.jsx'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, index, onOpenGallery }) {
  const reducedMotion = useReducedMotion()
  const accent = styles[project.accent] || styles.lavender
  const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const springTiltX = useSpring(tiltX, { stiffness: 170, damping: 22 })
  const springTiltY = useSpring(tiltY, { stiffness: 170, damping: 22 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)
  const glow = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, rgba(182, 91, 61, 0.22), transparent 68%)`

  useEffect(() => {
    if (reducedMotion) return undefined
    const canHover =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (canHover) return undefined

    const driftX = animate(glowX, [12, 88, 12], {
      duration: 12,
      repeat: Infinity,
      ease: 'easeInOut',
    })
    const driftY = animate(glowY, [18, 82, 18], {
      duration: 9,
      repeat: Infinity,
      ease: 'easeInOut',
    })
    return () => {
      driftX.stop()
      driftY.stop()
    }
  }, [reducedMotion, glowX, glowY])

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - bounds.left) / bounds.width
    const py = (event.clientY - bounds.top) / bounds.height
    tiltY.set((px - 0.5) * 6)
    tiltX.set((0.5 - py) * 6)
    glowX.set(px * 100)
    glowY.set(py * 100)
  }

  const resetTilt = () => {
    tiltX.set(0)
    tiltY.set(0)
    glowX.set(50)
    glowY.set(50)
  }

  const handleVisualClick = (event) => {
    if (!hasGallery) return
    event.preventDefault()
    event.stopPropagation()
    onOpenGallery?.(project)
  }

  return (
    <motion.article
      className={`${styles.card} ${styles[project.format]} ${accent}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 46 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : (index % 2) * 0.08 }}
      whileHover="hover"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        reducedMotion
          ? undefined
          : { rotateX: springTiltX, rotateY: springTiltY, transformPerspective: 1100 }
      }
    >
      <motion.div
        style={{ willChange: 'transform' }}
        animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: (index % 3) * 0.6 }}
      >
      <SmartLink
        to={`/projets/${project.slug}`}
        className={styles.link}
        aria-label={hasGallery ? `Ouvrir la galerie : ${project.title}` : `Voir l'étude de cas : ${project.title}`}
        onClick={(event) => {
          if (!hasGallery) return
          event.preventDefault()
          onOpenGallery?.(project)
        }}
      >
        {project.art ? (
          <div
            className={`${styles.visual} ${hasGallery ? styles.visualButton : ''}`}
            data-cursor={hasGallery ? 'Ouvrir la galerie' : "Voir l'étude de cas"}
            onClick={handleVisualClick}
            onKeyDown={(event) => {
              if (!hasGallery) return
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                event.stopPropagation()
                onOpenGallery?.(project)
              }
            }}
            role={hasGallery ? 'button' : undefined}
            tabIndex={hasGallery ? 0 : undefined}
            aria-label={hasGallery ? `Ouvrir la galerie du projet ${project.title}` : undefined}
          >
            <motion.span className={styles.spotlight} style={{ background: glow }} aria-hidden="true" />
            <motion.img
              src={project.art}
              alt={`Aperçu du projet : ${project.title}`}
              loading={index < 2 ? 'eager' : 'lazy'}
              variants={{ hover: { scale: reducedMotion ? 1 : 1.045 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className={styles.number}>{project.number}</span>
            {hasGallery && <span className={styles.count}>{project.gallery.length} captures</span>}
            <span className={styles.view}>
              {hasGallery ? (
                <>
                  Voir la galerie <Images size={17} aria-hidden="true" />
                </>
              ) : (
                <>
                  Voir l’étude de cas <ArrowUpRight size={17} aria-hidden="true" />
                </>
              )}
            </span>
          </div>
        ) : (
          <div className={styles.visualPlaceholder} data-cursor="Voir l'étude de cas">
            <motion.span className={styles.spotlight} style={{ background: glow }} aria-hidden="true" />
            <span className={styles.number}>{project.number}</span>
            <div className={styles.placeholderInner}>
              <p className={styles.placeholderEyebrow}>{project.type || project.category}</p>
              <p className={styles.placeholderTitle}>{project.title}</p>
              <p className={styles.placeholderHint}>Étude de cas</p>
            </div>
          </div>
        )}
        <div className={styles.meta}>
          <div className={styles.headingRow}>
            <h3>{project.title}</h3>
            <ArrowUpRight size={24} className={styles.arrow} aria-hidden="true" />
          </div>
          <p className={styles.type}>{project.type || project.category}</p>
          <p className={styles.summary}>{project.summary}</p>
          <div className={styles.info}>
            <span>{project.role}</span>
            <span>{project.date}</span>
          </div>
          {project.stack?.length > 0 && (
            <p className={styles.stack}>
              <span className={styles.stackLabel}>Technologies</span>
              {project.stack.join(' · ')}
            </p>
          )}
          <ul className={styles.tags}>
            {project.tags.slice(0, 3).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </SmartLink>
      </motion.div>
    </motion.article>
  )
}
