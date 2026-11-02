import { motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { site } from '@/content'

export function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.1 }}
    >
      <Link className="nav-brand" to="/">
        {site.brand}
      </Link>
      <nav className="nav-links" aria-label="Primary">
        {site.nav.map((item) =>
          item.endMatch ? (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            >
              {item.label}
            </NavLink>
          ) : (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ),
        )}
      </nav>
    </motion.header>
  )
}
