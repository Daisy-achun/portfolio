import { motion } from 'framer-motion'

const facts = [
  {
    k: 'Path',
    v: 'HHU 数学本 · BJTU 计算机硕 · LLM research',
  },
  {
    k: 'Community',
    v: 'StartBuild 1000+ · 抖音 AI 创变者计划 · 北方赛区',
  },
  {
    k: 'Wins',
    v: '2026 创变者总决赛全国亚军 · 跨年黑客松最佳产品创意 · 奖金近 7w',
  },
  {
    k: 'Loop',
    v: '独立开发 → 自媒体宣发 → 用户反馈 → 迭代优化',
  },
]

export function About() {
  return (
    <section className="section about" id="about">
      <motion.div
        className="about-grid"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75 }}
      >
        <div className="about-copy">
          <p className="eyebrow">About · 关于</p>
          <h2>
            Math brain.
            <br />
            Product hands.
            <br />
            Crowd energy.
          </h2>
          <p>
            我是 <strong>Daisy · 数学系阿纯</strong>。写代码，做产品，办黑客松，也在小红书讲故事。
            0 实习经历拿到抖音实习 offer；独立电商与知识付费累计盈利 2w+。
          </p>
          <p className="muted">
            I specialize in LLM apps, React/TS, Swift, and product design — and I
            care just as much about gathering people as shipping features.
          </p>
        </div>

        <ul className="about-facts">
          {facts.map((f, i) => (
            <motion.li
              key={f.k}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.55 }}
            >
              <span>{f.k}</span>
              <strong>{f.v}</strong>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
