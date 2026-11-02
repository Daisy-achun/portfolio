import { motion } from 'framer-motion'

const links = [
  { label: '小红书', detail: '数学系阿纯', href: 'https://xhslink.cn/o/5GwCPPcIICG' },
  { label: 'X', detail: '@achunmm', href: 'https://x.com/achunmm' },
  { label: 'GitHub', detail: 'chx0506', href: 'https://github.com/chx0506' },
]

export function Connect() {
  return (
    <section className="band connect" id="connect">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">Connect · 联系</p>
        <h2>
          Say hi.
          <br />
          来聊。
        </h2>
        <p className="lede">Products, hackathons, community — or just a good story.</p>

        <ul className="connect-list">
          {links.map((l, i) => (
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
        <p>hx chen · Daisy · 数学系阿纯</p>
        <p>build · ship · gather · keep soft</p>
      </footer>
    </section>
  )
}
