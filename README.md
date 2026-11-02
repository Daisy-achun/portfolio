# hx chen — portfolio

Personal site for **hx chen** (Daisy · 数学系阿纯 · [`chx0506`](https://github.com/chx0506)).

Art direction: **蜜光纸间** — warm feminine atelier, photographic hero, editorial work list, Anthropic-style blog.

## Run locally (on your machine)

`localhost:5173` only works on the computer where you start the dev server.

```bash
git clone https://github.com/chx0506/portfolio.git
cd portfolio
git checkout cursor/hx-chen-portfolio-5e7b
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build && npm run preview
```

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
4. Restart or let Vite HMR pick it up — the post appears on `/blog` and the home teaser automatically (sorted by `date`, newest first).

Routes: `/` home · `/blog` index · `/blog/:slug` article.

## Stack

Vite · React · TypeScript · Framer Motion · React Router · react-markdown
