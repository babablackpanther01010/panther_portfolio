import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative px-6 py-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pastel-teal/40 to-transparent" />

      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className="font-display text-3xl tracking-[0.3em] text-pastel-text sm:text-4xl md:text-5xl"
          animate={{
            textShadow: [
              '0 0 20px rgba(168, 230, 207, 0.2)',
              '0 0 40px rgba(126, 207, 192, 0.3)',
              '0 0 20px rgba(168, 230, 207, 0.2)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          WAKANDA <span className="text-pastel-teal">FOREVER</span>
        </motion.p>

        <p className="mt-6 text-sm tracking-wider text-pastel-text-muted">
          Built with care and creativity
        </p>
      </motion.div>
    </footer>
  )
}
