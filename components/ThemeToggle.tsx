'use client'

import { Sun, Moon } from 'lucide-react'
import { motion } from 'motion/react'
import { useTheme } from '@/lib/theme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="relative w-9 h-9 rounded-xl border flex items-center justify-center transition-colors"
      style={{
        background:  'var(--surface)',
        borderColor: 'var(--border)',
        color:       'var(--text)',
      }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -20, opacity: 0, scale: 0.8 }}
        animate={{ rotate: 0,   opacity: 1, scale: 1   }}
        exit={{ rotate: 20, opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.18 }}
      >
        {theme === 'dark'
          ? <Sun  size={15} strokeWidth={2} />
          : <Moon size={15} strokeWidth={2} />
        }
      </motion.div>
    </motion.button>
  )
}
