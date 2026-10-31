import { motion } from 'framer-motion'

export function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.1 }}
    >
      <a className="nav-brand" href="#top">
        hx chen
      </a>
      <nav className="nav-links" aria-label="Primary">
        <a href="#work">作品</a>
        <a href="#about">关于</a>
        <a href="#connect">联系</a>
      </nav>
    </motion.header>
  )
}
