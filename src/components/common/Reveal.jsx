import { motion, useReducedMotion } from 'framer-motion'

// Props: children is the content to reveal; className is an optional wrapper class.
function Reveal({ children, className }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) return children

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
