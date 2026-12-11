# RapidRead – Read Smarter, One Word at a Time
Client-side RSVP speed reader. Upload a PDF/TXT or paste text; words appear one at a time with the Optimal Recognition Point letter highlighted and pinned to the screen centre.

## Features
PDF.js (worker) extraction with progress and cancel · TXT/paste · ORP alignment with markers · 50–1000 WPM (slider, input, presets, live changes) · smart pauses (commas, sentences, paragraphs, long words) · play/pause/restart, ±10 words, seek bar, page jump · full screen · stats with adaptive time-left · light/dark/system theme, font size, focus colour · keyboard shortcuts · IndexedDB library with resume/delete · preferences in LocalStorage · clear-all-data.

## Architecture
`src/utils/text.ts` (clean, tokenize, ORP, delays) · `src/services/pdf.ts` (extraction) · `src/services/storage.ts` (LocalStorage + IndexedDB) · `src/hooks` (`useRsvp` timer chain with cleanup, `useShortcuts`) · `src/components`, `src/pages` (Home, Reader) · `tests/`.

## Run
```
npm install
npm run dev      # development
npm test         # Vitest
npm run build    # type-check + production build
```
## Deploy to Vercel
Push to GitHub, import the repo in Vercel (framework preset: Vite, build `npm run build`, output `dist`), or run `npx vercel`.

## Known limitations
Scanned PDFs have no text layer (OCR not included). Page *ranges*, library search/sort and component/responsive UI tests are not implemented yet; the preview panel is hidden on small screens. 

## Ideas
OCR (tesseract.js), AI summaries, multilingual tokenizing, comprehension quizzes, cloud sync, PWA.
