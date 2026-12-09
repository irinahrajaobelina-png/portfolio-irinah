import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { navigation } from '../data/profile.js'
import SmartLink from './SmartLink.jsx'
import styles from './Navigation.module.css'

export default function Navigation() {
  const location = useLocation()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const currentActive = location.pathname === '/' ? active : ''

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 32))

  useEffect(() => {
    if (location.pathname !== '/') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined

    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.bar}>
          <SmartLink
            to="/#top"
            className={styles.brand}
            aria-label="Retour en haut du site"
            onClick={() => setOpen(false)}
          >
            <span className={styles.monogram}>RY</span>
            <span className={styles.brandText}>Soft Dimension</span>
          </SmartLink>

          <nav className={styles.links} aria-label="Navigation principale">
            {navigation.map((item) => (
              <SmartLink
                key={item.id}
                to={`/#${item.id}`}
                className={`${styles.link} ${currentActive === item.id ? styles.active : ''}`}
              >
                <span className={styles.index}>{item.index}</span>
                {item.label}
                {currentActive === item.id && (
                  <motion.span layoutId="nav-underline" className={styles.underline} />
                )}
              </SmartLink>
            ))}
          </nav>

          <div className={styles.right}>
            <span className={styles.status}>
              <i aria-hidden="true" />
              Dispo. 2026 — 2027
            </span>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.mobilePanel}
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Navigation mobile">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.045 }}
                >
                  <SmartLink to={`/#${item.id}`} className={styles.mobileLink} onClick={() => setOpen(false)}>
                    <span>{item.index}</span>
                    {item.label}
                  </SmartLink>
                </motion.div>
              ))}
            </nav>
            <span className={styles.mobileNote}>Antananarivo · Madagascar</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
