/**
 * Site-wide copy & config.
 * Edit here to update brand, navigation, hero, about, and connect — no UI changes needed.
 */

export type NavItem = {
  label: string
  to: string
  /** Use NavLink active styles (e.g. blog index) */
  endMatch?: boolean
}

export type SocialLink = {
  label: string
  detail: string
  href: string
}

export type AboutNote = {
  k: string
  v: string
}

export const site = {
  brand: 'hx chen',
  title: 'hx chen',
  description: 'hx chen · Daisy · 数学系阿纯 — builder, creator, community lead.',
  github: 'https://github.com/chx0506',
  themeColor: '#F7E4E1',

  nav: [
    { label: '作品', to: '/#work' },
    { label: '博客', to: '/blog', endMatch: true },
    { label: '关于', to: '/#about' },
    { label: '联系', to: '/#connect' },
  ] satisfies NavItem[],

  hero: {
    image: '/media/hero-atmosphere.jpg',
    kicker: 'Daisy · 数学系阿纯',
    brand: 'hx chen',
    line: '能写代码，也能把故事讲完。',
    sub: 'Builder · creator · community lead in Beijing.',
    primaryCta: { label: '看作品', href: '#work' },
    secondaryCta: { label: 'GitHub', href: 'https://github.com/chx0506' },
  },

  work: {
    label: 'Selected work · 代表作',
    title: 'Things I shipped — not slides.',
    lede: '从独立开发到黑客松，再到把场子撑起来。Products that left the laptop.',
    experimentsLabel: 'Also experimenting',
  },

  blog: {
    label: 'Blog · 博客',
    title: 'Notes from the loop',
    teaserLede: '写产品、办场子、讲故事。A place to keep publishing.',
    indexLede: '写产品、办场子、讲故事。Shipping, gathering, and the soft parts in between.',
    moreLabel: '全部文章',
    backLabel: '← 博客',
    teaserCount: 2,
  },

  about: {
    label: 'About · 关于',
    image: '/media/about-wash.jpg',
    imageAlt: '水彩花瓣与墨迹',
    titleLines: ['Math brain.', 'Soft hands.', 'Crowd energy.'],
    /** Rendered as: 我是 <strong>{name}</strong>。{rest} */
    name: 'Daisy · 数学系阿纯',
    rest: '写代码，做产品，办黑客松，也在小红书讲故事。0 实习经历拿到抖音实习 offer；独立电商与知识付费累计盈利 2w+。',
    muted:
      'LLM apps · React/TS · Swift · product design — and gathering people with as much care as shipping features.',
    notes: [
      { k: 'Path', v: 'HHU 数学本 · BJTU 计算机硕 · LLM' },
      { k: 'Community', v: 'StartBuild 1000+ · 抖音创变者 · 北方赛区' },
      { k: 'Wins', v: '创变者全国亚军 · 黑客松最佳产品创意 · 奖金近 7w' },
      { k: 'Loop', v: '开发 → 宣发 → 反馈 → 迭代' },
    ] satisfies AboutNote[],
  },

  connect: {
    label: 'Connect · 联系',
    titleLines: ['Say hi.', '来聊。'],
    lede: 'Products, hackathons, community — or just a good story.',
    links: [
      { label: '小红书', detail: '数学系阿纯', href: 'https://xhslink.cn/o/5GwCPPcIICG' },
      { label: 'X', detail: '@achunmm', href: 'https://x.com/achunmm' },
      { label: 'GitHub', detail: 'chx0506', href: 'https://github.com/chx0506' },
    ] satisfies SocialLink[],
  },

  footer: {
    line1: 'hx chen · Daisy · 数学系阿纯',
    line2: 'build · ship · gather · keep soft',
  },
} as const
