import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
} from 'framer-motion'
import { useRef, useState, type PointerEvent } from 'react'
import { experiments, projects, type Project } from '../data/projects'

function WorkRow({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [hot, setHot] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 220, damping: 22 })
  const sy = useSpring(my, { stiffness: 220, damping: 22 })
  const rotate = useTransform(sx, [-40, 40], [-1.4, 1.4])

  const onMove = (e: PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 28)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 18)
  }

  const reset = () => {
    mx.set(0)
    my.set(0)
    setHot(false)
  }

  return (
    <motion.a
      ref={ref}
      className={`work-row${hot ? ' is-hot' : ''}`}
      href={project.live || project.href}
      target="_blank"
      rel="noreferrer"
      style={
        {
          ['--accent' as string]: project.accent,
          x: sx,
          y: sy,
          rotate,
        } as MotionStyle
      }
      onPointerEnter={() => setHot(true)}
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, delay: Math.min(i * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="work-index">{project.index}</span>
      <div className="work-main">
        <div className="work-titles">
          <h3>
            {project.title}
            <span className="work-en">{project.titleEn}</span>
          </h3>
          <p className="work-blurb">
            <span className="zh">{project.blurb}</span>
            <span className="en">{project.blurbEn}</span>
          </p>
        </div>
        <ul className="work-tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <span className="work-arrow" aria-hidden="true">
        ↗
      </span>
      <span className="work-glow" aria-hidden="true" />
    </motion.a>
  )
}

export function Work() {
  return (
    <section className="section work" id="work">
      <motion.div
        className="section-head"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow">Selected work · 代表作</p>
        <h2>Things I shipped — not slides.</h2>
        <p className="section-sub">
          从独立开发到黑客松，再到社区场子。Products, experiments, and loops that
          actually left the laptop.
        </p>
      </motion.div>

      <div className="work-list">
        {projects.map((p, i) => (
          <WorkRow key={p.id} project={p} i={i} />
        ))}
      </div>

      <motion.div
        className="experiments"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="eyebrow">More experiments</p>
        <ul>
          {experiments.map((e) => (
            <li key={e.name}>
              <a href={e.href} target="_blank" rel="noreferrer">
                <strong>{e.name}</strong>
                <span>{e.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
