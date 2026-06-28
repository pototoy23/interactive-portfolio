'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

// ─── Constants ───────────────────────────────────────────────────────────────
const TOTAL_FRAMES  = 240
const DEFAULT_FRAME = 85

// Source crop: centered 720×720 square from the 1280×720 frame
// This frames the head/bust tightly and discards the side letterboxing
const SRC_X = 280
const SRC_Y = 0
const SRC_W = 720
const SRC_H = 720

const framePath = (n: number) =>
  `/avatar-frames/frame-${String(n).padStart(4, '0')}.webp`

const defaultPos = (DEFAULT_FRAME - 1) / (TOTAL_FRAMES - 1) // ~0.352

// ─── Module-level image cache (shared across all Avatar instances) ────────────
const cache: HTMLImageElement[] = []   // index 1..TOTAL_FRAMES
let   cacheLoaded = 0
const cacheCallbacks = new Set<(n: number) => void>()

function ensureFramesLoaded(cb: (n: number) => void): () => void {
  cacheCallbacks.add(cb)
  if (cache.length === 0) {
    // First caller triggers the load
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      cache[i] = img
      // Prioritise the default frame so it shows instantly
      if (i === DEFAULT_FRAME) img.fetchPriority = 'high'
      img.src = framePath(i)
      img.onload = () => {
        cacheLoaded++
        cacheCallbacks.forEach(fn => fn(cacheLoaded))
      }
    }
  } else {
    // Already loading — report current progress immediately
    cb(cacheLoaded)
  }
  return () => cacheCallbacks.delete(cb)
}

// ─── Draw helper (outside component — no closure over React state) ────────────
function drawFrame(canvas: HTMLCanvasElement, frameNum: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const img = cache[frameNum]
  if (!img?.complete || !img.naturalWidth) return

  const { width: cw, height: ch } = canvas
  ctx.clearRect(0, 0, cw, ch)

  // Circular clip
  ctx.save()
  ctx.beginPath()
  ctx.arc(cw / 2, ch / 2, cw / 2, 0, Math.PI * 2)
  ctx.clip()

  ctx.drawImage(img, SRC_X, SRC_Y, SRC_W, SRC_H, 0, 0, cw, ch)
  ctx.restore()
}

// ─── Component ────────────────────────────────────────────────────────────────
export type AvatarState = 'idle' | 'thinking' | 'speaking'

interface AvatarProps {
  state?: AvatarState
  size?:  number
}

export function Avatar({ state = 'idle', size = 160 }: AvatarProps) {
  const canvasRef    = useRef<HTMLCanvasElement>(null)
  // Normalised position 0–1; maps linearly to frame 1–240
  const posRef       = useRef(defaultPos)
  const targetRef    = useRef(defaultPos)
  const rafRef       = useRef(0)
  const [loaded, setLoaded] = useState(cacheLoaded)
  const prefersReduced = useReducedMotion()
  const isCompact    = size <= 80

  // ── Start / join frame load ────────────────────────────────────────────────
  useEffect(() => {
    return ensureFramesLoaded(n => setLoaded(n))
  }, [])

  // ── Draw default frame as soon as it's available ──────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const target = Math.max(1, Math.min(TOTAL_FRAMES,
      Math.round(posRef.current * (TOTAL_FRAMES - 1)) + 1
    ))
    // Draw the best available frame — default first, whatever is loaded otherwise
    if (cache[target]?.complete && cache[target].naturalWidth) {
      drawFrame(canvas, target)
    } else if (cache[DEFAULT_FRAME]?.complete && cache[DEFAULT_FRAME].naturalWidth) {
      drawFrame(canvas, DEFAULT_FRAME)
    }
  }, [loaded])

  // ── Mouse → target position (full-size avatar only) ───────────────────────
  useEffect(() => {
    if (isCompact || prefersReduced) return
    const onMove = (e: MouseEvent) => {
      targetRef.current = Math.max(0, Math.min(1, e.clientX / window.innerWidth))
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [isCompact, prefersReduced])

  // ── rAF animation loop — lerp pos → target, redraw ───────────────────────
  useEffect(() => {
    if (isCompact) return           // compact uses static frame drawn above

    const loop = () => {
      const curr   = posRef.current
      const target = targetRef.current
      const next   = curr + (target - curr) * 0.12

      if (Math.abs(next - curr) > 0.0003) {
        posRef.current = next
        const frameNum = Math.max(1, Math.min(TOTAL_FRAMES,
          Math.round(next * (TOTAL_FRAMES - 1)) + 1
        ))
        const canvas = canvasRef.current
        if (canvas) drawFrame(canvas, frameNum)
      }

      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [isCompact])

  // ── Derived visuals ───────────────────────────────────────────────────────
  const loadPct   = Math.min(100, Math.round((loaded / TOTAL_FRAMES) * 100))
  const glowAlpha = state === 'speaking' ? 0.5 : state === 'thinking' ? 0.25 : 0.18
  const glowSpread = state === 'speaking' ? `0 0 28px 8px` : `0 0 14px 3px`

  return (
    <div className="relative flex-none" style={{ width: size, height: size }}>

      {/* Glow ring */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none transition-all duration-500"
        style={{ boxShadow: `${glowSpread} rgba(0,212,239,${glowAlpha})` }}
      />

      {/* Frame canvas */}
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="block rounded-full"
        aria-label="Joel Jacob avatar"
      />

      {/* Loading progress ring — full-size only */}
      {!isCompact && loadPct < 100 && (
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50" cy="50" r="48"
            fill="none"
            stroke="rgba(0,212,239,0.55)"
            strokeWidth="1.8"
            strokeDasharray={`${loadPct * 3.016} 301.6`}
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Thinking dots — compact mode */}
      <AnimatePresence>
        {state === 'thinking' && isCompact && (
          <motion.div
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 flex gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                className="block w-1 h-1 rounded-full"
                style={{ background: 'var(--accent)' }}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.14 }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
