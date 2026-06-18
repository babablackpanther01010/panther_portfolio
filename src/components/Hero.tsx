import { motion } from 'framer-motion'
import PantherMask from './PantherMask'

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      <div className="hero-gradient absolute inset-0" />
      <div className="pastel-grid absolute inset-0 opacity-60" />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pastel-teal/25"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pastel-sky/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <PantherMask />
        </motion.div>

        <motion.h1
          className="font-display mt-8 text-5xl tracking-[0.15em] text-pastel-text sm:text-7xl md:text-8xl text-glow"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          BLACK PANTHER
          <br />
          <span className="bg-gradient-to-r from-pastel-teal via-pastel-sage to-pastel-peach bg-clip-text text-transparent">
            PROJECTS
          </span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-lg font-light tracking-wide text-pastel-text-muted sm:text-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          A collection of missions, experiments, and creations.
        </motion.p>

        <motion.button
          onClick={scrollToProjects}
          className="group relative mt-10 overflow-hidden rounded-sm px-10 py-4 font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-pastel-teal via-pastel-sage to-pastel-teal" />
          <span
            className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ boxShadow: 'inset 0 0 30px rgba(168, 230, 207, 0.5)' }}
          />
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
              animation: 'shimmer 2s infinite',
            }}
          />
          <span className="absolute -inset-px rounded-sm bg-gradient-to-r from-pastel-mint via-pastel-sky to-pastel-mint opacity-70 blur-sm transition-opacity group-hover:opacity-100" />
          <span className="relative z-10">Explore Projects</span>
        </motion.button>

        <motion.div
          className="mt-16 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-pastel-teal/70">Scroll</span>
          <motion.div
            className="h-10 w-px bg-gradient-to-b from-pastel-teal to-transparent"
            animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  )
}
