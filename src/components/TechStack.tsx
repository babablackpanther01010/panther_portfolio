import { motion } from 'framer-motion'
import { technologies } from '../data/projects'

export default function TechStack() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 pastel-grid opacity-40" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-pastel-teal">
            Arsenal
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-wider text-pastel-text sm:text-5xl">
            TECH <span className="text-pastel-teal">STACK</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 energy-border" />
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {technologies.map((tech) => (
            <motion.span
              key={tech}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
              whileHover={{
                scale: 1.08,
                boxShadow: '0 4px 20px rgba(126, 207, 192, 0.25)',
              }}
              className="glass-card cursor-default rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-pastel-text-muted transition-colors duration-300 hover:border-pastel-teal/50 hover:text-pastel-teal sm:px-6 sm:py-3 sm:text-base"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
