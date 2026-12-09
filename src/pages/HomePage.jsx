import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../sections/About.jsx'
import Beyond from '../sections/Beyond.jsx'
import Contact from '../sections/Contact.jsx'
import Expertise from '../sections/Expertise.jsx'
import Hero from '../sections/Hero.jsx'
import Journey from '../sections/Journey.jsx'
import Work from '../sections/Work.jsx'

export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    document.title = 'Rajaobelina Yuan Irinah — Creative Developer'
  }, [])

  useEffect(() => {
    const target = location.hash?.slice(1) || location.state?.scrollTo
    if (!target) return undefined

    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
    }, 420)

    return () => window.clearTimeout(timer)
  }, [location.hash, location.key, location.state])

  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Work />
      <Journey />
      <Beyond />
      <Contact />
    </>
  )
}
