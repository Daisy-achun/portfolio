import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { site } from '@/content'

export function About() {
  const { about } = site
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section ref={ref} className="band about" id="about">
      <div className="about-layout">
        <motion.div
          className="about-visual"
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1 }}
        >
          <img src={about.image} alt={about.imageAlt} />
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75 }}
        >
          <p className="label">{about.label}</p>
          <h2>
            {about.titleLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </h2>
          <p>
            我是 <strong>{about.name}</strong>。{about.rest}
          </p>
          <p className="muted">{about.muted}</p>

          <dl className="about-notes">
            {about.notes.map((n) => (
              <div key={n.k}>
                <dt>{n.k}</dt>
                <dd>{n.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
