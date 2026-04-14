import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  reflection: string | null
  isLoading: boolean
  onReset: () => void
}

export default function TherapistReply({ reflection, isLoading, onReset }: Props) {
  return (
    <div className="flex h-full min-h-[500px] flex-col rounded-2xl border border-rose-400/30 bg-plum-800/60 p-8 shadow-2xl backdrop-blur">
      <div className="mb-6 flex items-center gap-2 border-b border-rose-400/20 pb-4">
        <span className="text-2xl">💜</span>
        <h2 className="font-serif text-2xl font-bold text-rose-300">
          Therapist Response
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full items-center justify-center"
            >
              <div className="flex gap-2">
                {[0, 1, 2].map(i => (
                  <motion.span
                    key={i}
                    className="h-3 w-3 rounded-full bg-rose-300"
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {!isLoading && reflection && (
            <motion.div
              key="reply"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-5 font-serif text-lg italic leading-relaxed text-rose-100"
            >
              {reflection.split('\n\n').map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.25, duration: 0.5 }}
                >
                  {para}
                </motion.p>
              ))}
            </motion.div>
          )}

          {!isLoading && !reflection && (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              className="font-serif italic text-rose-200/60"
            >
              Your reflection will appear here once you write and send your
              letter.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {!isLoading && reflection && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={onReset}
          className="mt-6 self-start rounded-full border border-rose-300/40 px-6 py-2 font-sans text-sm text-rose-200 transition hover:bg-rose-400/10"
        >
          Write another letter
        </motion.button>
      )}
    </div>
  )
}
