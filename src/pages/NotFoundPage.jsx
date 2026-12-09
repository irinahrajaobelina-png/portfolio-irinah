import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import SmartLink from '../components/SmartLink.jsx'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page introuvable — Rajaobelina Yuan Irinah'
  }, [])

  return (
    <section className={styles.page}>
      <div className="container">
        <span className="eyebrow">Erreur 404</span>
        <h1>
          Cette page a pris <em>un autre chemin.</em>
        </h1>
        <p>La page recherchée n’existe pas ou a été déplacée.</p>
        <SmartLink to="/" className={styles.link}>
          <ArrowLeft size={17} aria-hidden="true" /> Retour à l’accueil
        </SmartLink>
      </div>
    </section>
  )
}
