# Us, On Repeat.

A romantic memory site made with love, by Simran. It uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lucide icons and the browser audio API.

## Start here

1. Put JPEGs in `private/memories/` and update `src/lib/memories.ts` filenames as needed. The `/api/media/[id]` route serves these files without a login.
2. Add the licensed MP3 to `private/audio/story.mp3`. The `/api/audio/[id]` route serves the track without a login.
3. Optionally set `NEXT_PUBLIC_SPOTIFY_PLAYLIST` to your official Spotify playlist URL.
4. Run `npm run dev` and visit `http://localhost:3000`.

## Configuration

All memory copy, poem text, associated photo names, song metadata and ambient mood colors live in `src/lib/memories.ts`. `littleThings` and `letters` are in the same file. Add audio paths using each memory's ID. Replace a photo by replacing the corresponding file under `private/memories/`. Avoid putting personal assets in `public/`.

## Privacy notes

The seven provided images are stored in the ignored `private/memories/` directory. The website no longer has a login, so any deployed media endpoints are public. Keep these files out of public repositories. Vercel builds from the Git repository, so media files that remain ignored locally will not be present in the deployment; add them through a storage service or a private deployment upload if they should appear in production.

## Commands

- `npm run dev` — development server
- `npm run lint` — lint source
- `npx tsc --noEmit` — TypeScript check
- `npm run build` — production build
