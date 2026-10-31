# hx chen — portfolio

Artistic personal site for **hx chen** (Daisy · 数学系阿纯 · [`chx0506`](https://github.com/chx0506)).

Warm blush / rose / amber art direction — feminine, soft, and motion-rich.

## Stack

- Vite + React + TypeScript
- Framer Motion
- Custom canvas field + CSS atmosphere

## Run locally (on your machine)

`localhost:5173` only works **on the computer where you start the dev server**. Someone else’s cloud/VM `localhost` will not open on your laptop (`ERR_CONNECTION_REFUSED`).

```bash
git clone https://github.com/chx0506/portfolio.git
cd portfolio
git checkout cursor/hx-chen-portfolio-5e7b   # or your PR branch
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Preview the production build:

```bash
npm run build
npm run preview
```

## Deploy

Static `dist/` output — works on Vercel, Netlify, or GitHub Pages.
