import { motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'

export function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.1 }}
    >
      <Link className="nav-brand" to="/">
        hx chen
      </Link>
      <nav className="nav-links" aria-label="Primary">
        <Link to="/#work">作品</Link>
        <NavLink to="/blog" className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
          博客
        </NavLink>
        <Link to="/#about">关于</Link>
        <Link to="/#connect">联系</Link>
      </nav>
    </motion.header>
  )
}
