import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export default function Tilt({
  children,
  className = '',
  strength = 5,
  perspective = 900,
}) {
  const reducedMotion = useReducedMotion()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 160, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 160, damping: 20 })

  const handleMove = (event) => {
    if (reducedMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - bounds.left) / bounds.width
    const py = (event.clientY - bounds.top) / bounds.height
    rotateY.set((px - 0.5) * strength * 2)
    rotateX.set((0.5 - py) * strength * 2)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={
        reducedMotion
          ? undefined
          : { rotateX: springX, rotateY: springY, transformPerspective: perspective }
      }
    >
      <motion.div
        style={{ transformStyle: 'preserve-3d' }}
        animate={reducedMotion ? undefined : { y: [0, -5, 0], rotateZ: [0, 0.8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
