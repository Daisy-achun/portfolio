/**
 * Blog content loader.
 * Drop a Markdown file in /content/blog — it shows up on /blog and the home teaser.
 */

export type PostMeta = {
  slug: string
  title: string
  date: string
  excerpt: string
  lang?: string
}

export type Post = PostMeta & {
  content: string
}

type Frontmatter = {
  title?: string
  date?: string
  excerpt?: string
  lang?: string
}

const modules = import.meta.glob('../../../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseFrontmatter(raw: string): { data: Frontmatter; body: string } {
  if (!raw.startsWith('---')) {
    return { data: {}, body: raw.trim() }
  }
  const end = raw.indexOf('\n---', 3)
  if (end === -1) {
    return { data: {}, body: raw.trim() }
  }
  const block = raw.slice(3, end).trim()
  const body = raw.slice(end + 4).trim()
  const data: Frontmatter = {}
  for (const line of block.split('\n')) {
    const i = line.indexOf(':')
    if (i === -1) continue
    const key = line.slice(0, i).trim()
    let value = line.slice(i + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (key === 'title' || key === 'date' || key === 'excerpt' || key === 'lang') {
      data[key] = value
    }
  }
  return { data, body }
}

function slugFromPath(path: string) {
  const file = path.split('/').pop() ?? path
  return file.replace(/\.md$/, '')
}

function formatDisplayDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(d)
}

function toMeta(path: string, raw: string): PostMeta {
  const { data } = parseFrontmatter(raw)
  const slug = slugFromPath(path)
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? '1970-01-01',
    excerpt: data.excerpt ?? '',
    lang: data.lang,
  }
}

export function getAllPosts(): PostMeta[] {
  return Object.entries(modules)
    .map(([path, raw]) => toMeta(path, raw))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(slug: string): Post | undefined {
  const entry = Object.entries(modules).find(([path]) => slugFromPath(path) === slug)
  if (!entry) return undefined
  const [path, raw] = entry
  const { body } = parseFrontmatter(raw)
  return { ...toMeta(path, raw), content: body }
}

export function displayDate(iso: string) {
  return formatDisplayDate(iso)
}
