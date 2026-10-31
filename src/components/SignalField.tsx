import { useEffect, useRef } from 'react'

type Props = {
  className?: string
}

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  warm: boolean
}

export function SignalField({ className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0.5, y: 0.4 })
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0
    let dpr = 1
    const particles: Particle[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(28, Math.floor((w * h) / 18000))
      particles.length = 0
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.2 + Math.random() * 2.4,
          warm: Math.random() > 0.45,
        })
      }
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.current.x = (e.clientX - rect.left) / rect.width
      pointer.current.y = (e.clientY - rect.top) / rect.height
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      const g = ctx.createRadialGradient(
        w * pointer.current.x,
        h * pointer.current.y,
        0,
        w * 0.5,
        h * 0.45,
        Math.max(w, h) * 0.75,
      )
      g.addColorStop(0, 'rgba(255, 139, 122, 0.28)')
      g.addColorStop(0.35, 'rgba(228, 93, 117, 0.16)')
      g.addColorStop(0.7, 'rgba(240, 163, 94, 0.1)')
      g.addColorStop(1, 'rgba(248, 233, 235, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      const px = pointer.current.x * w
      const py = pointer.current.y * h

      for (const p of particles) {
        if (!reduced.current) {
          const dx = px - p.x
          const dy = py - p.y
          const dist = Math.hypot(dx, dy) + 0.001
          p.vx += (dx / dist) * 0.018
          p.vy += (dy / dist) * 0.018
          p.vx *= 0.96
          p.vy *= 0.96
          p.x += p.vx
          p.y += p.vy
          if (p.x < -20) p.x = w + 20
          if (p.x > w + 20) p.x = -20
          if (p.y < -20) p.y = h + 20
          if (p.y > h + 20) p.y = -20
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.warm
          ? 'rgba(228, 93, 117, 0.55)'
          : 'rgba(240, 163, 94, 0.55)'
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < 140 * 140) {
            const alpha = 1 - Math.sqrt(d2) / 140
            ctx.strokeStyle = `rgba(44, 22, 28, ${0.09 * alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
