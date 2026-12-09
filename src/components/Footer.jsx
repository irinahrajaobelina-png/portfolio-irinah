import { ArrowUpRight } from 'lucide-react'
import FloatingShapes from './FloatingShapes.jsx'
import Magnetic from './Magnetic.jsx'
import { navigation } from '../data/profile.js'
import SmartLink from './SmartLink.jsx'
import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <FloatingShapes />
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <span className={styles.eyebrow}>The Soft Dimension</span>
            <p className={styles.name}>Rajaobelina Yuan Irinah</p>
          </div>
          <nav className={styles.links} aria-label="Navigation de pied de page">
            {navigation.map((item) => (
              <SmartLink key={item.id} to={`/#${item.id}`} className="link-line">
                {item.label}
              </SmartLink>
            ))}
          </nav>
          <Magnetic strength={0.3}>
            <SmartLink to="/#top" className={styles.back}>
              Retour en haut <ArrowUpRight size={16} aria-hidden="true" />
            </SmartLink>
          </Magnetic>
        </div>
        <div className={styles.bottom}>
          <span>© {currentYear} — Tous droits réservés</span>
          <span>Conçu avec intention, à Antananarivo</span>
        </div>
      </div>
    </footer>
  )
}
