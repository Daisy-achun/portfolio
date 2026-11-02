import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="hero" id="top">
      <motion.div className="hero-media" style={{ y: imgY, scale: imgScale }} aria-hidden="true">
        <img
          src="/media/hero-atmosphere.jpg"
          alt=""
          className="hero-photo"
        />
        <div className="hero-veil" />
      </motion.div>

      <motion.div className="hero-content" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Daisy · 数学系阿纯
        </motion.p>

        <motion.h1
          className="hero-brand"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          hx chen
        </motion.h1>

        <motion.p
          className="hero-line"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.75 }}
        >
          能写代码，也能把故事讲完。
        </motion.p>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68, duration: 0.7 }}
        >
          Builder · creator · community lead in Beijing.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
        >
          <a className="text-link" href="#work">
            看作品 <span aria-hidden="true">↓</span>
          </a>
          <a
            className="text-link quiet"
            href="https://github.com/chx0506"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
