# hx chen — portfolio

Personal site for **hx chen** (Daisy · 数学系阿纯 · [`chx0506`](https://github.com/chx0506)).

Art direction: **蜜光纸间** — warm feminine atelier, photographic hero, editorial work list, Anthropic-style blog.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build && npm run preview
```

## Architecture

Designed for fast content edits and easy feature growth:

```
src/
  app/routes.tsx          # route table
  content/                # site copy + projects (edit content here)
  components/
    layout/               # Nav, ScrollToHash
    sections/             # Home sections (Hero, Work, About, Connect)
  features/blog/          # blog pages, Markdown, post loader
  pages/HomePage.tsx
  styles/                 # CSS by concern (tokens, hero, work, blog…)
content/blog/*.md         # Markdown posts (filename = slug)
```

| You want to… | Edit |
| --- | --- |
| Brand / hero / about / links | `src/content/site.ts` |
| Add a project | `src/content/projects.ts` |
| Add a blog post | `content/blog/<slug>.md` |
| Add a page / route | `src/app/routes.tsx` + page under `pages/` or `features/` |
| Tweak a section’s look | matching file in `src/styles/` |

Import with the `@/` alias (`@/content`, `@/features/blog`, …).

## Blog — how to add a post

1. Create a Markdown file in `content/blog/`, e.g. `content/blog/my-new-post.md`.
2. Use this frontmatter + body:

```md
---
title: Your title here
date: 2026-11-02
excerpt: One or two sentences for the index list.
lang: zh
---

Your article in Markdown…

## Subheading

Paragraphs, lists, and **emphasis** all work.
```

3. The filename (without `.md`) becomes the URL slug: `/blog/my-new-post`.
4. Vite HMR picks it up — the post appears on `/blog` and the home teaser automatically (sorted by `date`, newest first).

Routes: `/` home · `/blog` index · `/blog/:slug` article.

## Stack

Vite · React · TypeScript · Framer Motion · React Router · react-markdown
