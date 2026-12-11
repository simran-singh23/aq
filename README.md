# Us, On Repeat.

A private romantic memory site made with love, by Simran. It uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lucide icons and the browser audio API.

## Start here

1. Run `npm run setup:private` in an interactive terminal. Enter a password of at least 12 characters; input stays hidden. It writes the fixed username `parneet`, a scrypt hash, and a random session secret to a mode-600 `.env.local` file.
3. Put private JPEGs in `private/memories/` and update `src/lib/memories.ts` filenames as needed. They are delivered only by the authenticated `/api/media/[id]` route.
4. Add licensed MP3 audio to `private/audio/memory-01.mp3`, etc. Audio files use the same IDs in `src/lib/memories.ts` and are delivered by the authenticated `/api/audio/[id]` route. No music is bundled; the player gracefully stays paused until you add a track.
5. Optionally set `NEXT_PUBLIC_SPOTIFY_PLAYLIST` to your official Spotify playlist URL.
6. Run `npm run dev` and visit `http://localhost:3000`.

## Configuration

All memory copy, poem text, associated photo names, song metadata and ambient mood colors live in `src/lib/memories.ts`. `littleThings` and `letters` are in the same file. Add audio paths using each memory's ID. Replace a photo by replacing the corresponding file under `private/memories/`. Avoid putting personal assets in `public/`.

## Privacy notes

The seven provided images are stored in the ignored `private/memories/` directory. Direct media requests verify an HttpOnly signed session cookie, and the site opts out of search indexing. Keep `.env.local`, `private/memories/` and `private/audio/` out of public repositories. The built-in login throttling is process-local; for multiple production instances, use a shared rate-limit store. Deploy on a Node.js runtime with private persistent storage or move the media route to private object storage. Do not use a public static hosting setup for this private content.

For first deployment, use HTTPS; production cookies are marked Secure. Sessions expire after seven days. Username and password are never sent to client JavaScript, and the password is stored as a scrypt hash. To change the password, rerun the setup script and restart the server.

## Commands

- `npm run dev` — development server
- `npm run lint` — lint source
- `npx tsc --noEmit` — TypeScript check
- `npm run build` — production build
