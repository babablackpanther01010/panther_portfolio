import { motion } from 'framer-motion'
import { projects } from '../data/projects'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

function GitHubIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pastel-mint/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-pastel-teal">
            Missions
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-wider text-pastel-text sm:text-5xl md:text-6xl">
            PROJECT <span className="text-pastel-teal">ARCHIVE</span>
          </h2>
          <div className="mx-auto mt-4 h-px w-24 energy-border" />
        </motion.div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={cardVariants}
              className="group relative"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="glass-card relative overflow-hidden rounded-lg p-6 sm:p-8 transition-all duration-500 group-hover:border-pastel-teal/50 group-hover:shadow-[0_8px_40px_rgba(126,207,192,0.15)]">
                <div className="absolute inset-0 bg-gradient-to-br from-pastel-mint/0 via-pastel-sky/0 to-pastel-peach/0 opacity-0 transition-opacity duration-500 group-hover:from-pastel-mint/25 group-hover:via-pastel-sky/20 group-hover:to-pastel-peach/25 group-hover:opacity-100" />

                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-pastel-teal to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute left-3 top-3 h-4 w-4 border-l border-t border-pastel-teal/50 transition-colors duration-300 group-hover:border-pastel-teal" />
                <div className="absolute right-3 top-3 h-4 w-4 border-r border-t border-pastel-teal/50 transition-colors duration-300 group-hover:border-pastel-teal" />
                <div className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-pastel-teal/50 transition-colors duration-300 group-hover:border-pastel-teal" />
                <div className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-pastel-teal/50 transition-colors duration-300 group-hover:border-pastel-teal" />

                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-pastel-teal shadow-[0_0_8px_rgba(126,207,192,0.6)]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pastel-teal/80">
                      {project.id}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl tracking-wider text-pastel-text transition-colors duration-300 group-hover:text-pastel-teal sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-base text-pastel-text-muted transition-colors duration-300 group-hover:text-pastel-text sm:text-lg">
                    {project.description}
                  </p>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-pastel-teal transition-all duration-300 hover:gap-3 hover:text-pastel-sage"
                  >
                    <GitHubIcon />
                    View on GitHub
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
