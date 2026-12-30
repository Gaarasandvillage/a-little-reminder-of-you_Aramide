# A Little Reminder of You

A personalised digital gift — thoughtful, interactive, and made for one person.

## Version 2 upgrades

- Short elegant prologue before the bouquet
- Soft falling petals + warmer light after she says YES
- Stronger, slower closing bouquet + final line
- Polaroid-style photo album with captions
- “One of my favourite frames of you” on the first photo
- Thin progress indicator
- Soft paper texture + light grain
- Included soft ambient background music (starts only after the visitor taps the sound button)
- Playful NO-button movement
- Letter finish micro-interaction
- Tiny easter egg: click the final bouquet three times

## Recent reliability fixes

- Replay resets the complete opening sequence.
- The NO button supports pointer, touch, and keyboard interaction.
- The supplied ambient MP3 is bundled at `public/audio/soft-ambient.mp3` and enabled in `data/siteData.ts`; playback still requires a visitor tap and does not autoplay.
- Fonts are loaded locally to avoid Google Fonts build-time network requests.

See `TESTING-REPORT.md` for the checks performed, results, and the remaining local production-build verification.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Background music

The supplied ambient track is included at:

```
public/audio/soft-ambient.mp3
```

Music is enabled in `data/siteData.ts` and plays only after the visitor taps the Sound control. It does not autoplay. To disable the control, set `music.enabled` to `false`.

## Photos

Located in `public/images/`:

- `bouquet-opening.png`
- `bouquet-closing.png`
- `photo-1.jpg` … `photo-5.jpg`

## Editing content

All personal text lives in:

```
data/siteData.ts
```

## Deploy

1. Push to a private GitHub repository
2. Import into Vercel (Next.js is auto-detected)
3. Deploy

The live URL is public to anyone who has the link unless you add Vercel password protection.

## Notes

- No analytics, no tracking
- Works on iOS, Android, and desktop
- Images are optimised by Next.js
- Music is opt-in and does not autoplay
