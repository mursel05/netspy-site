# netspy-site

Website for [netspy](https://github.com/mursel05/netspy), which shows every request your Node.js server makes.

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis. Deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

The latest netspy version shown in the header comes from the npm registry and is cached for an hour.

Set `NEXT_PUBLIC_SITE_URL` if the site moves to a custom domain (used for canonical URLs, the sitemap and OG images).
