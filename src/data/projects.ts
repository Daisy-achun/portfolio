export type Project = {
  id: string
  index: string
  title: string
  titleEn: string
  blurb: string
  blurbEn: string
  tags: string[]
  href: string
  live?: string
  accent: string
}

export const projects: Project[] = [
  {
    id: 'plotplayer',
    index: '01',
    title: '专注羊',
    titleEn: 'PlotPlayer',
    blurb: 'AI 专注 App。独立开发 → 宣发 → 反馈 → 迭代，App Store Beta 内测 240+。',
    blurbEn: 'AI focus companion. Full shipping loop from build to beta with 240+ testers.',
    tags: ['Swift', 'iOS', 'Product'],
    href: 'https://github.com/chx0506/PlotPlayer',
    accent: '#E45D75',
  },
  {
    id: 'verso',
    index: '02',
    title: 'VERSO',
    titleEn: 'Multi-video sense',
    blurb: '多视频理解：跨视频提取、关联与总结，把多源内容织成统一语义视图。',
    blurbEn: 'Cross-video extraction and synthesis into one readable semantic view.',
    tags: ['HTML', 'LLM', 'Hackathon'],
    href: 'https://github.com/chx0506/VERSO',
    accent: '#F0A35E',
  },
  {
    id: 'xiaomi',
    index: '03',
    title: '小咪',
    titleEn: 'Xiaomi companion',
    blurb: '猫窝体重秤软件端：称重联调、陪伴聊天、健康洞察与社区。',
    blurbEn: 'Companion app for a smart cat scale — weigh, chat, insight, community.',
    tags: ['App', 'Hardware', 'AI'],
    href: 'https://github.com/chx0506/xiaomi-app',
    live: 'https://aidol-s2.vercel.app',
    accent: '#FF8B7A',
  },
  {
    id: 'moonwave',
    index: '04',
    title: '月潮 MoonWave',
    titleEn: 'Body tides',
    blurb: '先听见身体，再听见自己。纸艺海岸 · 潮汐日刊 · 海岛探索。',
    blurbEn: 'Read your cycle like tides — paper-craft coast, daily journal, island explore.',
    tags: ['TypeScript', 'Product'],
    href: 'https://github.com/chx0506/MoonWave',
    live: 'https://moon-wave.vercel.app',
    accent: '#D46A8A',
  },
  {
    id: 'pairread',
    index: '05',
    title: 'PairRead',
    titleEn: 'Bilingual notes',
    blurb: '海外信息双语阅读笔记：抓取文章后中英对照，划线、想法与分段翻译。',
    blurbEn: 'Bilingual reading notes — capture, align EN/ZH, highlight, and remember.',
    tags: ['Swift', 'iOS', 'LLM'],
    href: 'https://github.com/chx0506/PairRead',
    accent: '#2C161C',
  },
  {
    id: 'knowledge-daily',
    index: '06',
    title: '知乎趣报',
    titleEn: 'Knowledge Daily',
    blurb: '把知乎兴趣信号炼成有主线、有判断的个性化日报。知识炼金场黑客松作品。',
    blurbEn: 'Personal daily from interest signals — spine, judgment, original links.',
    tags: ['TypeScript', 'Hackathon'],
    href: 'https://github.com/chx0506/knowledge-daily',
    accent: '#E45D75',
  },
  {
    id: 'flipbook',
    index: '07',
    title: '巴厘岛翻页书',
    titleEn: 'Travel flipbook',
    blurb: '视频/攻略转可交互插画翻页书，行程与预算变成可翻的故事页。',
    blurbEn: 'Interactive illustrated flipbooks for travel narratives and planning.',
    tags: ['HTML', 'Narrative'],
    href: 'https://github.com/chx0506/bali-flipbook',
    live: 'https://chx0506.github.io/bali-flipbook/',
    accent: '#F0A35E',
  },
  {
    id: 'career',
    index: '08',
    title: 'Career Compass',
    titleEn: 'Path explorer',
    blurb: '兴趣、能力与目标匹配，快速定位潜在职业路径与下一步行动。',
    blurbEn: 'Match interests and strengths to paths — then suggest the next move.',
    tags: ['JavaScript', 'Demo'],
    href: 'https://github.com/chx0506/Career-Compass-demo',
    live: 'https://career-compass-demo-ten.vercel.app',
    accent: '#FF8B7A',
  },
]

export const experiments = [
  {
    name: 'term-float',
    desc: '桌面悬浮球：商业名词大白话解释',
    href: 'https://github.com/chx0506/term-float',
  },
  {
    name: 'video-to-flipbook',
    desc: '视频自动转插画翻页书技能',
    href: 'https://github.com/chx0506/video-to-flipbook',
  },
  {
    name: 'doc-html5-visuals',
    desc: '调研报告 HTML5 配图技能',
    href: 'https://github.com/chx0506/doc-html5-visuals-skill',
  },
  {
    name: 'insight-inn',
    desc: '洞察沉淀内容实验',
    href: 'https://github.com/chx0506/insight-inn',
  },
]
