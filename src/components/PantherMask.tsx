import { motion } from 'framer-motion'

export default function PantherMask() {
  return (
    <motion.div
      className="relative mx-auto"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <motion.div
        className="absolute inset-0 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(168, 230, 207, 0.5) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.svg
        viewBox="0 0 200 240"
        className="relative h-48 w-40 sm:h-64 sm:w-52 md:h-80 md:w-64 animate-pulse-glow"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="maskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4f0e8" />
            <stop offset="50%" stopColor="#b8e8dc" />
            <stop offset="100%" stopColor="#d4f0e8" />
          </linearGradient>
          <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a8e6cf" />
            <stop offset="50%" stopColor="#7ecfc0" />
            <stop offset="100%" stopColor="#b8dce8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.ellipse
          cx="100"
          cy="120"
          rx="85"
          ry="100"
          stroke="url(#glowGradient)"
          strokeWidth="1"
          fill="none"
          opacity="0.4"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <path
          d="M100 20 C60 20 30 50 25 90 C20 120 30 150 45 170 C55 185 70 195 85 200
             L85 210 C85 220 90 230 100 235 C110 230 115 220 115 210 L115 200
             C130 195 145 185 155 170 C170 150 180 120 175 90 C170 50 140 20 100 20Z"
          fill="url(#maskGradient)"
          stroke="url(#glowGradient)"
          strokeWidth="2"
          filter="url(#glow)"
        />

        <path
          d="M55 45 C45 25 35 20 30 35 C28 45 35 55 45 60 C50 55 53 50 55 45Z"
          fill="url(#maskGradient)"
          stroke="url(#glowGradient)"
          strokeWidth="1.5"
        />
        <path
          d="M145 45 C155 25 165 20 170 35 C172 45 165 55 155 60 C150 55 147 50 145 45Z"
          fill="url(#maskGradient)"
          stroke="url(#glowGradient)"
          strokeWidth="1.5"
        />

        <motion.path
          d="M65 95 C70 85 85 85 90 95 C85 105 70 105 65 95Z"
          fill="#7ecfc0"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.path
          d="M110 95 C115 85 130 85 135 95 C130 105 115 105 110 95Z"
          fill="#7ecfc0"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
        />

        <path
          d="M95 125 L100 135 L105 125 Z"
          fill="#6bbfb0"
        />

        <motion.path
          d="M100 140 L100 195 M80 155 L120 155 M75 175 L125 175"
          stroke="url(#glowGradient)"
          strokeWidth="1"
          opacity="0.5"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.circle
          cx="100"
          cy="65"
          r="8"
          stroke="url(#glowGradient)"
          strokeWidth="1.5"
          fill="none"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.path
          d="M100 58 L100 72 M93 65 L107 65"
          stroke="#7ecfc0"
          strokeWidth="1"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.svg>
    </motion.div>
  )
}
