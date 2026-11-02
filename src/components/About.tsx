import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const notes = [
  { k: 'Path', v: 'HHU 数学本 · BJTU 计算机硕 · LLM' },
  { k: 'Community', v: 'StartBuild 1000+ · 抖音创变者 · 北方赛区' },
  { k: 'Wins', v: '创变者全国亚军 · 黑客松最佳产品创意 · 奖金近 7w' },
  { k: 'Loop', v: '开发 → 宣发 → 反馈 → 迭代' },
]

export function About() {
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
          <img src="/media/about-wash.jpg" alt="水彩花瓣与墨迹" />
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75 }}
        >
          <p className="label">About · 关于</p>
          <h2>
            Math brain.
            <br />
            Soft hands.
            <br />
            Crowd energy.
          </h2>
          <p>
            我是 <strong>Daisy · 数学系阿纯</strong>。写代码，做产品，办黑客松，也在小红书讲故事。
            0 实习经历拿到抖音实习 offer；独立电商与知识付费累计盈利 2w+。
          </p>
          <p className="muted">
            LLM apps · React/TS · Swift · product design — and gathering people
            with as much care as shipping features.
          </p>

          <dl className="about-notes">
            {notes.map((n) => (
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
