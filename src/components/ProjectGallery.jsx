import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import styles from './ProjectGallery.module.css'

export default function ProjectGallery({ project, onClose }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const reducedMotion = useReducedMotion()
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)

  const images = project?.gallery ?? []
  const total = images.length

  const paginate = useCallback(
    (step) => {
      if (total === 0) return
      setDirection(step)
      setIndex((current) => (current + step + total) % total)
    },
    [total],
  )

  const goTo = (target) => {
    if (target === index) return
    setDirection(target > index ? 1 : -1)
    setIndex(target)
  }

  useEffect(() => {
    if (!project) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') paginate(-1)
      if (event.key === 'ArrowRight') paginate(1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, paginate])

  if (!project || total === 0) return null

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStartX.current = touch.clientX
    touchStartY.current = touch.clientY
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current == null || touchStartY.current == null) return
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStartX.current
    const deltaY = touch.clientY - touchStartY.current
    touchStartX.current = null
    touchStartY.current = null

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return
    if (deltaX > 0) paginate(-1)
    else paginate(1)
  }

  const variants = {
    enter: (dir) => ({
      opacity: 0,
      x: reducedMotion ? 0 : dir > 0 ? 48 : -48,
      scale: reducedMotion ? 1 : 0.985,
    }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir) => ({
      opacity: 0,
      x: reducedMotion ? 0 : dir > 0 ? -48 : 48,
      scale: reducedMotion ? 1 : 0.985,
    }),
  }

  const current = images[index]

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Galerie du projet ${project.title}`}
        >
          <motion.div
            className={styles.dialog}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.header}>
              <div className={styles.heading}>
                <p className={styles.eyebrow}>{project.category}</p>
                <h3 className={styles.title}>{project.title}</h3>
              </div>
              <div className={styles.headerActions}>
                <span className={styles.counter} aria-live="polite">
                  {index + 1}/{total}
                </span>
                <button type="button" className={styles.close} onClick={onClose} aria-label="Fermer la galerie">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className={styles.stage} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
              <button
                type="button"
                className={`${styles.nav} ${styles.prev}`}
                onClick={() => paginate(-1)}
                aria-label="Image précédente"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>

              <div className={styles.figureWrap}>
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.figure
                    key={current.src}
                    className={styles.figure}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img src={current.src} alt={current.alt} className={styles.image} draggable="false" />
                  </motion.figure>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className={`${styles.nav} ${styles.next}`}
                onClick={() => paginate(1)}
                aria-label="Image suivante"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            {total > 1 && (
              <div className={styles.thumbs} role="tablist" aria-label="Miniatures de la galerie">
                {images.map((item, itemIndex) => (
                  <button
                    key={item.src}
                    type="button"
                    role="tab"
                    aria-selected={itemIndex === index}
                    aria-label={`Aller à l’image ${itemIndex + 1} sur ${total}`}
                    className={`${styles.thumb} ${itemIndex === index ? styles.thumbActive : ''}`}
                    onClick={() => goTo(itemIndex)}
                  >
                    <img src={item.src} alt="" loading="lazy" draggable="false" />
                  </button>
                ))}
              </div>
            )}

            <p className={styles.caption}>{current.alt}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
