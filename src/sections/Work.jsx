import { useState } from 'react'
import FloatingShapes from '../components/FloatingShapes.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectGallery from '../components/ProjectGallery.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { projects } from '../data/projects.js'
import styles from './Work.module.css'

export default function Work() {
  const [activeProject, setActiveProject] = useState(null)
  const [galleryKey, setGalleryKey] = useState(0)

  const openGallery = (project) => {
    setActiveProject(project)
    setGalleryKey((value) => value + 1)
  }

  return (
    <section id="work" className={`section ${styles.work}`}>
      <FloatingShapes variant="work" />
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Selected works"
          title={
            <>
              Six idées, six <em>univers.</em>
            </>
          }
          description="Chaque projet est présenté comme une étude de cas : son contexte, mon rôle et ce que j’ai construit."
        />

        <div className={styles.gallery}>
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} onOpenGallery={openGallery} />
          ))}
        </div>

        <p className={styles.footnote}>06 études de cas · 2025 — 2026</p>
      </div>

      <ProjectGallery key={galleryKey} project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
