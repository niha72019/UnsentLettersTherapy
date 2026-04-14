import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import type { LetterInput } from '../types'

interface Props {
  onSubmit: (input: LetterInput) => void
  isLoading: boolean
}

export default function LetterForm({ onSubmit, isLoading }: Props) {
  const [recipient, setRecipient] = useState('')
  const [letter, setLetter] = useState('')

  const canSubmit =
    recipient.trim().length > 0 && letter.trim().length > 0 && !isLoading

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    onSubmit({ recipient: recipient.trim(), letter: letter.trim() })
  }

  return (
    <motion.form
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="flex h-full flex-col rounded-2xl bg-cream p-8 text-plum-900 shadow-2xl"
    >
      <div className="mb-6 flex items-center gap-2 border-b-2 border-plum-700/10 pb-4">
        <span className="text-2xl">📝</span>
        <h2 className="font-serif text-2xl font-bold text-plum-700">Your Letter</h2>
      </div>

      <label className="mb-2 font-sans text-sm font-medium text-plum-700/80">
        To:
      </label>
      <input
        type="text"
        value={recipient}
        onChange={e => setRecipient(e.target.value)}
        placeholder="my past self, an old friend, mom, someone I lost…"
        className="mb-6 border-b-2 border-plum-700/20 bg-transparent pb-2 font-serif text-lg text-plum-900 placeholder:text-plum-700/30 focus:border-rose-400 focus:outline-none"
        disabled={isLoading}
      />

      <textarea
        value={letter}
        onChange={e => setLetter(e.target.value)}
        placeholder="Pour out what you could never send. Nothing here is saved."
        className="mb-6 flex-1 resize-none border-none bg-transparent font-serif text-lg leading-relaxed text-plum-900 placeholder:text-plum-700/30 focus:outline-none"
        rows={12}
        disabled={isLoading}
      />

      <motion.button
        type="submit"
        disabled={!canSubmit}
        whileHover={canSubmit ? { scale: 1.02 } : undefined}
        whileTap={canSubmit ? { scale: 0.98 } : undefined}
        className="self-end rounded-full bg-plum-700 px-8 py-3 font-sans font-medium text-cream transition hover:bg-plum-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isLoading ? 'Reflecting…' : 'Reflect'}
      </motion.button>
    </motion.form>
  )
}
