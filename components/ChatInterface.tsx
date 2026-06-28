'use client'

import { useChat } from 'ai/react'
import { useRef, useEffect, useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, MapPin, Mail } from 'lucide-react'

import { Avatar, type AvatarState } from './Avatar'
import { MessageBubble, TypingIndicator } from './MessageBubble'
import { SuggestionChips } from './SuggestionChips'
import { ProjectCards } from './ProjectCards'

const PROJECT_RE = /project|work|portfolio|built|showcase|what have you done|achievement/i
const CONTACT_RE = /contact|email|call|reach|hire|book|schedule|collaborat|work together/i

export function ChatInterface() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, append, status } =
    useChat({ api: '/api/chat' })

  const bottomRef    = useRef<HTMLDivElement>(null)
  const inputRef     = useRef<HTMLInputElement>(null)
  const [chips, setChips]       = useState(true)
  const [focused, setFocused]   = useState(false)

  const hasMessages = messages.length > 0
  const isStreaming = status === 'streaming'

  const avatarState: AvatarState =
    isLoading || isStreaming
      ? 'thinking'
      : messages.at(-1)?.role === 'assistant'
      ? 'speaking'
      : 'idle'

  /* ── Derived inline content triggers ─────────────────────────────────── */
  const lastUserMsg = useMemo(
    () => [...messages].reverse().find(m => m.role === 'user'),
    [messages]
  )
  const lastIsAI  = messages.at(-1)?.role === 'assistant'
  const settled   = lastIsAI && !isLoading

  const showProjects = settled && !!lastUserMsg && PROJECT_RE.test(lastUserMsg.content)
  const showContact  = settled && !!lastUserMsg && CONTACT_RE.test(lastUserMsg.content)

  /* ── Auto-scroll ──────────────────────────────────────────────────────── */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  /* ── Handlers ─────────────────────────────────────────────────────────── */
  const onChip = (text: string) => { setChips(false); append({ role: 'user', content: text }) }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    setChips(false)
    handleSubmit(e)
  }

  const showTyping = isLoading && !isStreaming && messages.at(-1)?.role !== 'assistant'

  return (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg)' }}>

      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <header
        className="flex-none flex items-center justify-between px-5 py-3.5 transition-all"
        style={{
          borderBottom: hasMessages ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <AnimatePresence mode="wait">
          {hasMessages ? (
            <motion.div
              key="compact"
              className="flex items-center gap-3 min-w-0"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Avatar state={avatarState} size={40} />
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight truncate" style={{ color: 'var(--text)' }}>
                  Joel Jacob
                </p>
                <p className="text-[11px] leading-tight" style={{ color: 'var(--text-2)' }}>
                  Senior Manufacturing Engineer
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" className="w-10 h-10" />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {hasMessages && (
            <motion.a
              key="email-btn"
              href="mailto:joelljacob23@gmail.com"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border"
              style={{ color: 'var(--text-2)', borderColor: 'var(--border)', background: 'var(--surface)' }}
            >
              <Mail size={11} />
              Get in touch
            </motion.a>
          )}
        </AnimatePresence>
      </header>

      {/* ── Scroll area ──────────────────────────────────────────────────── */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'var(--scrollbar) transparent' }}
      >
        <div className="w-full px-5">

          {/* Hero — only when no messages */}
          <AnimatePresence>
            {!hasMessages && (
              <motion.section
                key="hero"
                className="flex flex-col items-center text-center pt-4 pb-4"
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Avatar */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Avatar state={avatarState} size={160} />
                </motion.div>

                {/* Greeting */}
                <motion.div
                  className="mt-7 space-y-1.5"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.45 }}
                >
                  <h1
                    className="text-[1.85rem] font-bold tracking-tight leading-tight"
                    style={{ color: 'var(--text)' }}
                  >
                    Hey, I&apos;m Joel Jacob 👋
                  </h1>
                  <p className="text-base font-medium" style={{ color: 'var(--text-2)' }}>
                    Senior Manufacturing Engineer
                  </p>
                  <p
                    className="flex items-center justify-center gap-1.5 text-sm"
                    style={{ color: 'var(--text-2)', opacity: 0.6 }}
                  >
                    <MapPin size={11} style={{ color: 'var(--accent)' }} strokeWidth={2.5} />
                    Singapore&nbsp;·&nbsp;PH
                  </p>
                </motion.div>

                {/* Short tagline */}
                <motion.p
                  className="mt-5 text-sm max-w-[340px] leading-relaxed"
                  style={{ color: 'var(--text-2)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                >
                  16+ years engineering complex systems, now applying that rigour to
                  process automation. Ask me anything.
                </motion.p>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Spacer so first message isn't flush to top when hero exits */}
          {hasMessages && <div className="h-4" />}

          {/* Messages */}
          {messages.map((msg, i) => {
            if (msg.role === 'system') return null
            const isLastAI = msg.role === 'assistant' && i === messages.length - 1
            return (
              <MessageBubble
                key={msg.id}
                message={msg}
                isStreaming={isLastAI && isStreaming}
              />
            )
          })}

          {/* Typing dots while waiting for first token */}
          <AnimatePresence>
            {showTyping && <TypingIndicator key="typing" />}
          </AnimatePresence>

          {/* Project cards inline after relevant AI reply */}
          <AnimatePresence>
            {showProjects && <ProjectCards key="projects" />}
          </AnimatePresence>

          {/* Contact CTA pair */}
          <AnimatePresence>
            {showContact && (
              <motion.div
                key="contact-cta"
                className="flex gap-2 flex-wrap my-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.25, duration: 0.3 }}
              >
                <a
                  href="mailto:joelljacob23@gmail.com"
                  className="text-sm px-5 py-2.5 rounded-full font-medium transition-opacity hover:opacity-85"
                  style={{ background: 'var(--accent)', color: '#000' }}
                >
                  Email Joel
                </a>
                <a
                  href="https://cal.com/joel-jacob"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-5 py-2.5 rounded-full font-medium border transition-colors"
                  style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'transparent' }}
                >
                  Book a call
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={bottomRef} className="h-2" />
        </div>
      </div>

      {/* ── Input bar (sticky bottom) ──────────────────────────────────── */}
      <footer className="flex-none px-5 pb-6 pt-3">
        <div className="w-full">

          {/* Chips — visible only on load */}
          <AnimatePresence>
            {chips && !hasMessages && (
              <SuggestionChips onChipClick={onChip} />
            )}
          </AnimatePresence>

          {/* Input */}
          <form onSubmit={onSubmit} className="relative">
            <input
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              disabled={isLoading}
              placeholder={hasMessages ? 'Ask a follow-up...' : 'Ask me anything...'}
              autoComplete="off"
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full text-sm py-[14px] pl-5 pr-[52px] rounded-2xl outline-none transition-all duration-200"
              style={{
                background:  'var(--surface)',
                border:      `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
                color:       'var(--text)',
                boxShadow:   focused ? '0 0 0 3px var(--accent-dim)' : 'none',
              }}
            />
            {/* Placeholder color override via global when dark */}
            <style>{`input::placeholder { color: var(--text-2); }`}</style>

            <motion.button
              type="submit"
              disabled={isLoading || !input.trim()}
              whileTap={{ scale: 0.88 }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-25 transition-opacity"
              style={{ background: 'var(--accent)' }}
              aria-label="Send"
            >
              <ArrowUp size={15} color="#000" strokeWidth={2.6} />
            </motion.button>
          </form>

          <p
            className="text-center text-[10px] mt-2.5"
            style={{ color: 'var(--text-2)', opacity: 0.35 }}
          >
            Powered by Groq&nbsp;·&nbsp;Answers reflect Joel&apos;s real background
          </p>
        </div>
      </footer>
    </div>
  )
}
