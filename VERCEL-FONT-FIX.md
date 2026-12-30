# Vercel font build fix

The original `app/layout.tsx` imported Cormorant Garamond, Inter, and Caveat from `next/font/google`. Next.js downloads Google Fonts CSS and font files during `next build`. The deployment was failing inside that Google font loader.

This version removes the build-time Google Fonts dependency and loads the already-bundled variable font at `app/fonts/GeistVF.woff` through `next/font/local`.

Files changed:
- `app/layout.tsx`
- `app/globals.css`
- `tailwind.config.ts`

The sans-serif text uses the bundled Geist font. Serif text uses Georgia/Times New Roman system fallbacks. Handwritten text uses Segoe Print/Bradley Hand/Comic Sans/cursive system fallbacks. This can look slightly different from the original Google fonts, but prevents Vercel from needing to contact Google Fonts during the build.

After replacing the three changed files in your local Git project, run:

```bash
npm run build
```

Then commit and push:

```bash
git add app/layout.tsx app/globals.css tailwind.config.ts
git commit -m "Fix Vercel font build by using local font"
git push origin main
```

Vercel should automatically start a new deployment.
