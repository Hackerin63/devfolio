# DevFolio — Premium Developer Portfolio

Cinematic, fully animated freelance developer portfolio built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens http://localhost:3000)
npm run dev

# 3. Production build
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
devfolio-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          ← All sections + components
│   ├── main.jsx         ← React entry point
│   └── index.css        ← Tailwind + global styles
├── index.html           ← SEO meta, fonts, structured data
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── vercel.json          ← Vercel SPA routing
├── netlify.toml         ← Netlify SPA routing
└── .gitignore
```

---

## 🎨 Customise (open src/App.jsx)

| What | Where |
|---|---|
| Your name / email / phone | Search `Arjun Dev`, `arjun@devfolio.in`, `+91 98765 43210` |
| Services | `SERVICES` array |
| Projects | `PROJECTS` array (add real `live` / `github` URLs) |
| Pricing cards | `PRODUCTS` array |
| Testimonials | `TESTIMONIALS` array |
| Skill bars | `SKILLS` array (0–100) |
| Hero counters | `COUNTERS` array |
| Accent colours | `C` object — change `purple` and `blue` |
| WhatsApp number | Search `wa.me/91987654321` |

---

## ☁️ Deploy

### Vercel (recommended)
```bash
npm i -g vercel
vercel --prod
```
Or connect your GitHub repo at vercel.com — Vite is auto-detected.

### Netlify
```bash
npm run build
npx netlify-cli deploy --dir=dist --prod
```
Or drag-and-drop the `dist/` folder at app.netlify.com/drop.

### GitHub Pages
```bash
# 1. Add to vite.config.js: base: '/your-repo-name/',
# 2. npm i -D gh-pages
# 3. Add to package.json scripts: "deploy": "npm run build && gh-pages -d dist"
# 4. npm run deploy
```

---

## ✨ Features

- Cinematic boot/loading animation (3–4 s)
- Custom dual-layer cursor (desktop)
- WebGL-style particle canvas
- Scroll-progress bar
- Framer Motion scroll-triggered reveals
- Glassmorphism cards with hover lift
- Typing animation (hero)
- Animated skill progress bars
- Auto-rotating testimonials carousel
- Working contact form with success state
- Back-to-top button
- Sticky animated navbar
- Full SEO (OG, Twitter Card, JSON-LD)
- Fully responsive (320 px → 2560 px)
- Code-split bundles (React / Framer / Icons)

---

MIT License — free to use for personal or commercial portfolios.
