/**
 * Portfolio projects & experiments.
 * Add a project here — Work section picks it up automatically.
 */

export type Project = {
  id: string
  code: string
  year: string
  title: string
  titleEn: string
  blurb: string
  blurbEn: string
  meta: string
  href: string
  live?: string
}

export type Experiment = {
  name: string
  desc: string
  href: string
}

export const projects: Project[] = [
  {
    id: 'plotplayer',
    code: 'PP',
    year: '25',
    title: '专注羊',
    titleEn: 'PlotPlayer',
    blurb: 'AI 专注 App。独立开发 → 宣发 → 反馈 → 迭代，App Store Beta 内测 240+。',
    blurbEn: 'AI focus companion — full shipping loop, 240+ beta testers.',
    meta: 'Swift · iOS',
    href: 'https://github.com/chx0506/PlotPlayer',
  },
  {
    id: 'verso',
    code: 'VR',
    year: '25',
    title: 'VERSO',
    titleEn: 'Multi-video sense',
    blurb: '多视频理解：跨视频提取、关联与总结，织成统一语义视图。',
    blurbEn: 'Cross-video extraction into one readable semantic view.',
    meta: 'LLM · Hackathon',
    href: 'https://github.com/chx0506/VERSO',
  },
  {
    id: 'xiaomi',
    code: 'XM',
    year: '25',
    title: '小咪',
    titleEn: 'Cat companion',
    blurb: '猫窝体重秤软件端：称重联调、陪伴聊天、健康洞察与社区。',
    blurbEn: 'Companion app for a smart cat scale — weigh, chat, insight.',
    meta: 'App · Hardware',
    href: 'https://github.com/chx0506/xiaomi-app',
    live: 'https://aidol-s2.vercel.app',
  },
  {
    id: 'moonwave',
    code: 'MW',
    year: '25',
    title: '月潮',
    titleEn: 'MoonWave',
    blurb: '先听见身体，再听见自己。纸艺海岸 · 潮汐日刊 · 海岛探索。',
    blurbEn: 'Read your cycle like tides — paper coast, daily journal.',
    meta: 'TypeScript · Product',
    href: 'https://github.com/chx0506/MoonWave',
    live: 'https://moon-wave.vercel.app',
  },
  {
    id: 'pairread',
    code: 'PR',
    year: '25',
    title: 'PairRead',
    titleEn: 'Bilingual notes',
    blurb: '海外信息双语阅读笔记：中英对照、划线、想法与分段翻译。',
    blurbEn: 'Bilingual reading notes — capture, align, remember.',
    meta: 'Swift · LLM',
    href: 'https://github.com/chx0506/PairRead',
  },
  {
    id: 'knowledge-daily',
    code: 'KD',
    year: '25',
    title: '知乎趣报',
    titleEn: 'Knowledge Daily',
    blurb: '把知乎兴趣信号炼成有主线、有判断的个性化日报。',
    blurbEn: 'A personal daily with spine, judgment, and original links.',
    meta: 'Hackathon',
    href: 'https://github.com/chx0506/knowledge-daily',
  },
  {
    id: 'flipbook',
    code: 'BF',
    year: '25',
    title: '巴厘岛翻页书',
    titleEn: 'Travel flipbook',
    blurb: '攻略变成可交互插画翻页书——行程与预算都是故事页。',
    blurbEn: 'Interactive illustrated flipbooks for travel narratives.',
    meta: 'Narrative',
    href: 'https://github.com/chx0506/bali-flipbook',
    live: 'https://chx0506.github.io/bali-flipbook/',
  },
  {
    id: 'career',
    code: 'CC',
    year: '24',
    title: 'Career Compass',
    titleEn: 'Path explorer',
    blurb: '兴趣、能力与目标匹配，快速定位潜在职业路径。',
    blurbEn: 'Match interests to paths — then suggest the next move.',
    meta: 'Demo',
    href: 'https://github.com/chx0506/Career-Compass-demo',
    live: 'https://career-compass-demo-ten.vercel.app',
  },
]

export const experiments: Experiment[] = [
  { name: 'term-float', desc: '商业名词大白话悬浮球', href: 'https://github.com/chx0506/term-float' },
  { name: 'video-to-flipbook', desc: '视频转插画翻页书', href: 'https://github.com/chx0506/video-to-flipbook' },
  { name: 'doc-html5-visuals', desc: '调研报告配图技能', href: 'https://github.com/chx0506/doc-html5-visuals-skill' },
  { name: 'insight-inn', desc: '洞察沉淀实验', href: 'https://github.com/chx0506/insight-inn' },
]
