# Birthday Surprise Website ♡

A responsive six-page React birthday experience inspired by the supplied pink romantic reference.

## Run locally
1. Install Node.js 18 or newer.
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown by Vite.
5. Run `npm run build` to create the production build in `dist/`.

## Personalize the website
Edit `src/data/content.js` to change her name, birthday wishes, memory captions, story chapters, letter and final surprise message.

Replace the six sample SVG images in `public/images/` with your own images. Keep the same filenames (`memory-1.svg` through `memory-6.svg`) or update the image paths in `content.js`. JPG, PNG and WebP are supported too.

## Background music
Place your own audio file at `public/music/background.mp3`. The music controls in the header provide play/pause and mute. Browsers require a user click before audio can start. No copyrighted music is bundled.

## Pages
- `/` Welcome
- `/birthday` Birthday celebration and interactive cake
- `/memories` clickable photo gallery and full-screen preview
- `/story` animated love story timeline
- `/letter` envelope opening and typewriter letter
- `/surprise` interactive gift reveal and confetti

## Tech
React, Vite, Tailwind CSS, Framer Motion, React Router DOM, Lucide React. Frontend only; no backend, database, authentication or API.
