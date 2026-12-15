# eCube – Next.js redesign
Next.js 15 · React 19 · Tailwind CSS 3 · Motion (Framer Motion) · GSAP ScrollTrigger · Lucide

    npm install
    npm run dev     # http://localhost:3000
    npm run build && npm start

All copy lives in `lib/content.ts` (taken from ecube.club). Images load from ecube.club via `next/image`
(allow-listed in `next.config.mjs`); to self-host, download them into `public/` and update the paths.
