import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export default function Parallax({ children, speed = 48, scale = 1, className = '' }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])

  return (
    <div ref={ref} className={className}>
      <motion.div style={reducedMotion ? undefined : { y, scale, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  )
}
