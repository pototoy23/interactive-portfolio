'use client'

import { motion, AnimatePresence } from 'motion/react'

const CHIPS = [
  'Show me your best projects',
  'What tools do you use?',
  'How can we collaborate?',
  'Tell me a fun fact',
]

interface SuggestionChipsProps {
  onChipClick: (text: string) => void
}

export function SuggestionChips({ onChipClick }: SuggestionChipsProps) {
  return (
    <motion.div
      className="flex flex-wrap gap-2 justify-center mb-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      {CHIPS.map((chip, i) => (
        <motion.button
          key={chip}
          onClick={() => onChipClick(chip)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 + i * 0.06, duration: 0.22 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="text-xs px-3.5 py-2 rounded-full border transition-all duration-150"
          style={{
            background:  'transparent',
            borderColor: 'var(--border)',
            color:       'var(--text-2)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.color       = 'var(--accent)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.color       = 'var(--text-2)'
          }}
        >
          {chip}
        </motion.button>
      ))}
    </motion.div>
  )
}
