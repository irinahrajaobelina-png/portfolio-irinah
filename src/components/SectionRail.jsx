import { useEffect, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import { useLocation } from 'react-router-dom'
import { navigation } from '../data/profile.js'
import SmartLink from './SmartLink.jsx'
import styles from './SectionRail.module.css'

export default function SectionRail() {
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const [active, setActive] = useState('')
  const isHome = location.pathname === '/'

  useEffect(() => {
    if (!isHome) return undefined

    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  if (!isHome) return null

  return (
    <nav className={styles.rail} aria-label="Sections de la page">
      <motion.span
        className={styles.progress}
        style={{ scaleY: scrollYProgress }}
        aria-hidden="true"
      />
      <ol>
        {navigation.map((item) => (
          <li key={item.id}>
            <SmartLink
              to={`/#${item.id}`}
              className={`${styles.link} ${active === item.id ? styles.active : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              <span className={styles.label} aria-hidden="true">
                <span className={styles.index}>{item.index}</span>
                {item.label}
              </span>
              <span className={styles.dot} aria-hidden="true" />
              <span className="sr-only">{item.label}</span>
            </SmartLink>
          </li>
        ))}
      </ol>
    </nav>
  )
}
