import { motion } from 'framer-motion'
import { site } from '@/content'

export function Connect() {
  const { connect, footer } = site

  return (
    <section className="band connect" id="connect">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">{connect.label}</p>
        <h2>
          {connect.titleLines.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </h2>
        <p className="lede">{connect.lede}</p>

        <ul className="connect-list">
          {connect.links.map((l, i) => (
            <motion.li
              key={l.label}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
            >
              <a href={l.href} target="_blank" rel="noreferrer">
                <span className="connect-label">{l.label}</span>
                <span className="connect-detail">{l.detail}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <footer className="site-footer">
        <p>{footer.line1}</p>
        <p>{footer.line2}</p>
      </footer>
    </section>
  )
}
