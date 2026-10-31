import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SignalField } from './SignalField'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const yBrand = useTransform(scrollYProgress, [0, 1], [0, 80])
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 40])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15])

  return (
    <section ref={ref} className="hero" id="top" aria-label="Hero">
      <SignalField className="hero-field" />
      <div className="hero-wash" aria-hidden="true" />

      <motion.div className="hero-inner" style={{ opacity }}>
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          Daisy · 数学系阿纯 · Signal Room
        </motion.p>

        <motion.h1
          className="hero-brand"
          style={{ y: yBrand }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          hx chen
        </motion.h1>

        <motion.div className="hero-copy" style={{ y: yCopy }}>
          <motion.p
            className="hero-line"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            能写代码，也能把故事讲完。
          </motion.p>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          >
            Builder · creator · community lead. Shipping LLM products, telling
            stories, gathering people in Beijing.
          </motion.p>
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.65 }}
        >
          <a className="btn btn-primary" href="#work">
            See the work
          </a>
          <a
            className="btn btn-ghost"
            href="https://github.com/chx0506"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-hidden="true"
      >
        <span>scroll</span>
        <i />
      </motion.div>
    </section>
  )
}
