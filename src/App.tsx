import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingHero from './components/LandingHero'
import LetterForm from './components/LetterForm'
import TherapistReply from './components/TherapistReply'
import PrivacyNote from './components/PrivacyNote'
import { reflect } from './mock/reflect'
import type { LetterInput } from './types'

type Screen = 'landing' | 'letter'

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [reflection, setReflection] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (input: LetterInput) => {
    setIsLoading(true)
    setReflection(null)
    const result = await reflect(input)
    setReflection(result.text)
    setIsLoading(false)
  }

  const handleReset = () => {
    setReflection(null)
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <motion.div key="landing" exit={{ opacity: 0 }}>
            <LandingHero onBegin={() => setScreen('letter')} />
          </motion.div>
        )}

        {screen === 'letter' && (
          <motion.main
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto min-h-screen max-w-7xl px-6 py-12"
          >
            <header className="mb-8 flex items-center justify-between">
              <h1 className="font-serif text-2xl font-bold text-cream">
                💜 Unsent Letters Therapy
              </h1>
              <button
                onClick={() => {
                  setScreen('landing')
                  setReflection(null)
                }}
                className="font-sans text-sm text-rose-200 transition hover:text-rose-300"
              >
                ← Home
              </button>
            </header>

            <div className="grid gap-6 md:grid-cols-2">
              <LetterForm onSubmit={handleSubmit} isLoading={isLoading} />
              <TherapistReply
                reflection={reflection}
                isLoading={isLoading}
                onReset={handleReset}
              />
            </div>

            <p className="mt-16 text-center font-serif text-sm italic text-rose-200/60">
              Some words deserve to exist — even if they're never sent.
            </p>
          </motion.main>
        )}
      </AnimatePresence>
      <PrivacyNote />
    </>
  )
}
