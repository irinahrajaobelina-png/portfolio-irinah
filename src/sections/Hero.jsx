import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import Magnetic from '../components/Magnetic.jsx'
import SmartLink from '../components/SmartLink.jsx'
import { profile } from '../data/profile.js'
import styles from './Hero.module.css'

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 90, damping: 20 })
  const springY = useSpring(pointerY, { stiffness: 90, damping: 20 })
  const orbOneX = useTransform(springX, [-1, 1], [-55, 55])
  const orbOneY = useTransform(springY, [-1, 1], [-38, 38])
  const orbTwoX = useTransform(springX, [-1, 1], [40, -40])
  const orbTwoY = useTransform(springY, [-1, 1], [30, -30])
  const frameRotate = useTransform(springX, [-1, 1], [-1.5, 1.5])

  const handleMove = (event) => {
    if (reducedMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1)
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section id="top" className={styles.hero} onPointerMove={handleMove} onPointerLeave={resetPointer}>
      <motion.div className={styles.orbLayer} style={{ x: orbOneX, y: orbOneY }} aria-hidden="true">
        <span className={`${styles.shape} ${styles.shapeOne}`} />
      </motion.div>
      <motion.div className={styles.orbLayer} style={{ x: orbTwoX, y: orbTwoY }} aria-hidden="true">
        <span className={`${styles.shape} ${styles.shapeTwo}`} />
      </motion.div>
      <motion.span
        className={styles.ring}
        style={{ x: orbTwoX, y: orbOneY }}
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Portfolio · The Soft Dimension
          </motion.span>

          <h1 className={styles.name}>
            <span className={styles.lineMask}>
              <motion.span
                className={styles.lineInner}
                initial={{ y: reducedMotion ? '0%' : '115%' }}
                animate={{ y: '0%' }}
                transition={{ duration: reducedMotion ? 0 : 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                RAJAOBELINA
              </motion.span>
            </span>
            <span className={`${styles.lineMask} ${styles.secondLine}`}>
              <motion.span
                className={styles.lineInner}
                initial={{ y: reducedMotion ? '0%' : '115%' }}
                animate={{ y: '0%' }}
                transition={{ duration: reducedMotion ? 0 : 0.95, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                YUAN <em>IRINAH</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className={styles.role}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {profile.role}
          </motion.p>

          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.62 }}
          >
            <span className={styles.dot} aria-hidden="true" />
            {profile.availabilityBadge}
          </motion.div>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.72 }}
          >
            <Magnetic className={styles.magnetic}>
              <SmartLink to="/#work" className={`${styles.cta} ${styles.primary}`}>
                Découvrir mes projets <ArrowUpRight size={18} aria-hidden="true" />
              </SmartLink>
            </Magnetic>
            <Magnetic className={styles.magnetic}>
              <SmartLink to="/#contact" className={styles.cta}>
                Me contacter <ArrowDownRight size={18} aria-hidden="true" />
              </SmartLink>
            </Magnetic>
            <Magnetic className={styles.magnetic}>
              <a className={styles.cta} href={profile.cvUrl} download>
                Télécharger mon CV <Download size={18} aria-hidden="true" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.p
            className={styles.location}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <MapPin size={15} aria-hidden="true" /> {profile.location}
          </motion.p>
        </div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotate: frameRotate }}
        >
          <div className={styles.portraitFrame} data-cursor="Le portrait">
            <img
              src="/images/portrait.jpeg"
              alt="Portrait de Rajaobelina Yuan Irinah"
              width="900"
              height="1100"
            />
          </div>
          <div className={styles.floatingNote}>
            <span className="mono">L3 · Génie Logiciel</span>
            <strong>ESMIA Innovation</strong>
          </div>
          <span className={styles.sticker} aria-hidden="true">
            RY / 26
          </span>
        </motion.div>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              Soft Dimension <i>✳</i> Web &amp; Mobile <i>✳</i> Creative Development <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <SmartLink to="/#about" className={styles.scrollHint}>
        Défiler <ArrowDown size={15} aria-hidden="true" />
      </SmartLink>
    </section>
  )
}
