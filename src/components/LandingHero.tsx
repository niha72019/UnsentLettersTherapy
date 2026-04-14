import { motion } from 'framer-motion'

interface Props {
  onBegin: () => void
}

export default function LandingHero({ onBegin }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
        className="mb-6 text-6xl"
      >
        💜
      </motion.div>
      <h1 className="font-serif text-5xl font-bold leading-tight text-cream md:text-7xl">
        Unsent Letters Therapy
      </h1>
      <p className="mt-6 max-w-xl font-serif text-lg italic text-rose-200 md:text-2xl">
        A private, emotionally safe space to say what you never could.
      </p>
      <div className="mt-6 h-1 w-24 rounded-full bg-rose-400" />
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onBegin}
        className="mt-12 rounded-full bg-rose-400 px-10 py-4 font-sans text-lg font-medium text-plum-900 shadow-xl shadow-rose-400/20 transition hover:bg-rose-300"
      >
        Write a letter
      </motion.button>
      <p className="mt-10 font-sans text-xs uppercase tracking-widest text-rose-200/70">
        No account · No storage · Nothing is saved
      </p>
    </motion.section>
  )
}
