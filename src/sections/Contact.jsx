import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import AnimatedText from '../components/AnimatedText.jsx'
import CopyEmailButton from '../components/CopyEmailButton.jsx'
import FloatingShapes from '../components/FloatingShapes.jsx'
import Magnetic from '../components/Magnetic.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/profile.js'
import styles from './Contact.module.css'

export default function Contact() {
  const mailto = `mailto:${profile.contacts.email}?subject=${encodeURIComponent(
    'Opportunité de stage — développement web et mobile',
  )}`

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <FloatingShapes variant="contact" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title={
              <>
                Et si on donnait
                <br />
                <em>forme à votre prochaine idée ?</em>
              </>
            }
            description={profile.availabilityMessage}
          />
          <Reveal delay={0.18}>
            <div className={styles.headActions}>
              <Magnetic className={styles.magnetic}>
                <a className={styles.mainCta} href={mailto}>
                  Écrire un email <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic className={styles.magnetic}>
                <a className={styles.ghostCta} href={profile.cvUrl} download>
                  Télécharger le CV <Download size={18} aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <div className={styles.details}>
          <Reveal>
            <div className={styles.detail}>
              <span className={styles.label}>
                <Mail size={16} aria-hidden="true" /> Email
              </span>
              <a className={styles.value} href={mailto}>
                {profile.contacts.email}
              </a>
              <CopyEmailButton email={profile.contacts.email} />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={styles.detail}>
              <span className={styles.label}>
                <Phone size={16} aria-hidden="true" /> Téléphones
              </span>
              <div className={styles.phones}>
                {profile.contacts.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone}`}>
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className={styles.detail}>
              <span className={styles.label}>
                <MapPin size={16} aria-hidden="true" /> Localisation
              </span>
              <p className={styles.value}>{profile.location}</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className={styles.detail}>
              <span className={styles.label}>Disponibilité</span>
              <p className={styles.value}>{profile.availabilityPeriod}</p>
            </div>
          </Reveal>
        </div>

        <AnimatedText as="p" text={profile.tagline} className={styles.closing} amount={0.5} />
      </div>
    </section>
  )
}
