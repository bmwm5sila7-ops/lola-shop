# LOLA SHOP — Zamonaviy Ayollar Kiyimlari Internet Do‘koni (Demo)

React, TypeScript, Vite, Tailwind CSS, Motion va Lucide ikonkalari asosida yaratilgan zamonaviy ayollar modasi demo vitrinasi.

## O‘rnatish va ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:3000` manzilini oching.

## Yig‘ish (Production Build)

```bash
npm run build
```

## Bepul hostingga joylash

### 1. Vercel
Loyihada `vercel.json` tayyor sozlangan:
1. Kodni GitHub repozitoriysiga yuklang.
2. [vercel.com](https://vercel.com) da **Add New Project** tugmasini bosing va repozitoriyni tanlang.
3. Framework: `Vite`, Build command: `npm run build`, Output directory: `dist` avtomatik aniqlanadi — **Deploy** tugmasini bosing.

### 2. GitHub Pages
1. Agar repozitoriy nomi `https://<username>.github.io/<repo>/` ko‘rinishida bo‘lsa, `vite.config.ts` ichiga `base: '/<repo>/'` qo‘shing.
2. `npm run build` bajaring va `dist/` papkasini `gh-pages` orqali yoki GitHub Actions (`actions/deploy-pages`) yordamida nashr qiling.
