'use client'

import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface Message {
  id: string
  role: string
  content: string
}

interface MessageBubbleProps {
  message: Message
  isStreaming?: boolean
}

export function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <motion.div
        className="flex justify-end mb-4"
        initial={{ opacity: 0, x: 12, y: 4 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="max-w-[78%] text-sm leading-relaxed px-4 py-2.5 rounded-[18px] rounded-tr-[5px]"
          style={{
            background: 'var(--surface)',
            color:      'var(--text)',
            border:     '1px solid var(--border)',
          }}
        >
          {message.content}
        </div>
      </motion.div>
    )
  }

  /* ── AI message ───────────────────────────────────────────────────────── */
  return (
    <motion.div
      className="flex mb-5"
      initial={{ opacity: 0, x: -10, y: 4 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Cyan left accent */}
      <span
        className="flex-none w-[2.5px] rounded-full mr-4 mt-1 self-stretch"
        style={{ background: 'var(--accent)', opacity: 0.7, minHeight: '14px' }}
      />

      <div
        className="chat-md text-sm flex-1"
        style={{ color: 'var(--text)' }}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {message.content}
        </ReactMarkdown>
        {isStreaming && <span className="typing-cursor" />}
      </div>
    </motion.div>
  )
}

/* ── Typing indicator ─────────────────────────────────────────────────────── */
export function TypingIndicator() {
  return (
    <motion.div
      className="flex items-center mb-5"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <span
        className="flex-none w-[2.5px] rounded-full mr-4"
        style={{ background: 'var(--accent)', opacity: 0.7, height: '20px' }}
      />
      <div className="dot-pulse flex gap-1.5 items-center">
        <span /><span /><span />
      </div>
    </motion.div>
  )
}
