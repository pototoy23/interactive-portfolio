'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number; hue: number; size: number; alpha: number
  vx: number; vy: number; decay: number
}

interface Splash {
  x: number; y: number; r: number; targetR: number; alpha: number; hue: number
}

export function MouseEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = window.innerWidth
    let H = window.innerHeight

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W; canvas.height = H
    }
    resize()
    window.addEventListener('resize', resize)

    // Mouse target + lerped blob position
    let mx = W / 2, my = H / 2
    let bx = W / 2, by = H / 2  // blob (lerped)
    let hue = 180
    let globalAlpha = 0           // fades in on activity, out on inactivity
    let lastMove = Date.now()
    let raf = 0

    const particles: Particle[] = []
    const splashes:  Splash[]   = []

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      lastMove = Date.now()
      hue = (hue + 1.6) % 360

      for (let i = 0; i < 3; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 12,
          y: e.clientY + (Math.random() - 0.5) * 12,
          hue: (hue + i * 10) % 360,
          size: Math.random() * 5 + 2,
          alpha: 0.55,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          decay: 0.014 + Math.random() * 0.009,
        })
      }
      if (particles.length > 160) particles.splice(0, particles.length - 160)
    }

    const onClick = (e: MouseEvent) => {
      // Liquid rings — 4 expanding circles with staggered sizes
      for (let i = 0; i < 4; i++) {
        splashes.push({
          x: e.clientX, y: e.clientY,
          r: i * 8,
          targetR: 60 + i * 35,
          alpha: 0.9 - i * 0.18,
          hue: (hue + i * 28) % 360,
        })
      }
      // Radial burst particles
      for (let i = 0; i < 22; i++) {
        const angle = (i / 22) * Math.PI * 2
        const speed = Math.random() * 4.5 + 1.5
        particles.push({
          x: e.clientX, y: e.clientY,
          hue: (hue + i * 16) % 360,
          size: Math.random() * 5.5 + 2,
          alpha: 1,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          decay: 0.024,
        })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      const inactive = Date.now() - lastMove > 2000
      globalAlpha = inactive
        ? Math.max(0, globalAlpha - 0.006)
        : Math.min(1, globalAlpha + 0.05)

      if (globalAlpha > 0.005) {
        // Lerp blob toward mouse
        bx += (mx - bx) * 0.07
        by += (my - by) * 0.07

        // ── Large outer glow blob ──────────────────────────────────────────
        const outer = ctx.createRadialGradient(bx, by, 0, bx, by, 260)
        outer.addColorStop(0,   `hsla(${hue},           100%, 60%, ${0.16 * globalAlpha})`)
        outer.addColorStop(0.4, `hsla(${(hue+45)%360},  100%, 55%, ${0.09 * globalAlpha})`)
        outer.addColorStop(0.75,`hsla(${(hue+90)%360},  100%, 50%, ${0.04 * globalAlpha})`)
        outer.addColorStop(1,   `hsla(${hue},           100%, 60%, 0)`)
        ctx.fillStyle = outer
        ctx.beginPath(); ctx.arc(bx, by, 260, 0, Math.PI * 2); ctx.fill()

        // ── Dense inner core ───────────────────────────────────────────────
        const inner = ctx.createRadialGradient(bx, by, 0, bx, by, 90)
        inner.addColorStop(0,  `hsla(${(hue+20)%360}, 100%, 70%, ${0.28 * globalAlpha})`)
        inner.addColorStop(0.5,`hsla(${(hue+50)%360}, 100%, 60%, ${0.14 * globalAlpha})`)
        inner.addColorStop(1,  `hsla(${hue},          100%, 60%, 0)`)
        ctx.fillStyle = inner
        ctx.beginPath(); ctx.arc(bx, by, 90, 0, Math.PI * 2); ctx.fill()
      }

      // ── Trail particles ────────────────────────────────────────────────
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        ctx.save()
        ctx.globalAlpha = p.alpha * Math.max(globalAlpha, 0.4) // keep burst visible even at low gAlpha
        ctx.shadowColor = `hsl(${p.hue}, 100%, 60%)`
        ctx.shadowBlur  = 10
        ctx.fillStyle   = `hsl(${p.hue}, 100%, 65%)`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill()
        ctx.restore()

        p.x += p.vx; p.y += p.vy
        p.alpha -= (inactive && globalAlpha < 0.5) ? p.decay * 3 : p.decay
        p.size  *= 0.975
        p.vx    *= 0.96; p.vy *= 0.96
        if (p.alpha <= 0.01 || p.size < 0.3) particles.splice(i, 1)
      }

      // ── Liquid splash rings ────────────────────────────────────────────
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i]
        ctx.save()
        ctx.globalAlpha = s.alpha
        ctx.strokeStyle = `hsl(${s.hue}, 100%, 65%)`
        ctx.shadowColor = `hsl(${s.hue}, 100%, 60%)`
        ctx.shadowBlur  = 18
        ctx.lineWidth   = 1.8
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke()
        ctx.restore()

        s.r     += (s.targetR - s.r) * 0.13
        s.alpha -= 0.022
        if (s.alpha <= 0) splashes.splice(i, 1)
      }

      hue = (hue + 0.25) % 360
      raf = requestAnimationFrame(draw)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('click',     onClick)
    draw()

    return () => {
      window.removeEventListener('resize',    resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click',     onClick)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[60]"
      aria-hidden="true"
    />
  )
}
