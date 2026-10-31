import { motion } from 'framer-motion'

const links = [
  {
    label: '小红书',
    detail: '数学系阿纯',
    href: 'https://xhslink.cn/o/5GwCPPcIICG',
  },
  {
    label: 'X',
    detail: '@achunmm',
    href: 'https://x.com/achunmm',
  },
  {
    label: 'GitHub',
    detail: 'chx0506',
    href: 'https://github.com/chx0506',
  },
]

export function Connect() {
  return (
    <section className="section connect" id="connect">
      <motion.div
        className="connect-inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow">Connect · 联系</p>
        <h2>Say hi. 来聊。</h2>
        <p className="section-sub">
          Products, hackathons, community, or just a good story — ping me.
        </p>

        <ul className="connect-links">
          {links.map((l, i) => (
            <motion.li
              key={l.label}
              whileHover={{ x: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              custom={i}
            >
              <a href={l.href} target="_blank" rel="noreferrer">
                <span className="connect-label">{l.label}</span>
                <span className="connect-detail">{l.detail}</span>
                <span className="connect-go" aria-hidden="true">
                  →
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <footer className="site-footer">
        <p>hx chen · Daisy · 数学系阿纯</p>
        <p>build · ship · gather people · keep learning</p>
      </footer>
    </section>
  )
}
