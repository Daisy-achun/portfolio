import { motion } from 'framer-motion'
import { experiments, projects, site } from '@/content'

export function Work() {
  const { work } = site

  return (
    <section className="band work" id="work">
      <motion.header
        className="band-intro"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">{work.label}</p>
        <h2>{work.title}</h2>
        <p className="lede">{work.lede}</p>
      </motion.header>

      <ol className="project-list">
        {projects.map((p, i) => (
          <motion.li
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.24) }}
          >
            <a
              className="project"
              href={p.live || p.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="project-code">
                {p.code}–{p.year}
              </span>
              <div className="project-body">
                <h3>
                  <span className="zh">{p.title}</span>
                  <span className="en">{p.titleEn}</span>
                </h3>
                <p className="project-blurb">
                  <span className="zh">{p.blurb}</span>
                  <span className="en">{p.blurbEn}</span>
                </p>
              </div>
              <span className="project-meta">{p.meta}</span>
              <span className="project-go" aria-hidden="true">
                ↗
              </span>
            </a>
          </motion.li>
        ))}
      </ol>

      <motion.div
        className="experiments"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className="label">{work.experimentsLabel}</p>
        <ul>
          {experiments.map((e) => (
            <li key={e.name}>
              <a href={e.href} target="_blank" rel="noreferrer">
                <em>{e.name}</em>
                <span>{e.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
