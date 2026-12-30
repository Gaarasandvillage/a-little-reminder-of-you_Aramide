# Vercel build fixes

This project avoids build-time Google Fonts downloads by loading the bundled Geist font locally (`next/font/local`).

The bouquet stem animation uses SVG `strokeDasharray` / `strokeDashoffset` instead of animating `pathLength` inside Framer Motion variants. This keeps the stem-drawing animation while avoiding the TypeScript incompatibility reported by Vercel in `components/BouquetSVG.tsx`.

## Before deploying

Run locally from the project directory:

```bash
npm install
npm run build
```

Then commit and push the changed files to the same GitHub branch connected to Vercel.
