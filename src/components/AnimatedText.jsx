import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

export default function AnimatedText({
  text,
  className = '',
  as = 'p',
  delay = 0,
  stagger = 0.028,
  amount = 0.35,
}) {
  const reducedMotion = useReducedMotion()
  const Tag = as

  if (!text) return null

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  const words = text.split(' ')
  const Component = motion[as] || motion.p

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            className="word"
            style={{ display: 'inline-block', willChange: 'transform, opacity' }}
            variants={{
              hidden: { opacity: 0, y: '0.55em' },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Component>
  )
}
