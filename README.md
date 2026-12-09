# Aasha M — The Creative Universe

Portfolio site built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and GSAP.

## Run locally
    npm install
    npm run dev

## Production build
    npm run build      # type-checks, then builds to dist/
    npm run preview    # serve dist/ locally

## Deploy to Vercel
Import the repository in Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`. No environment variables are required.

## Content sources
All copy comes from `aasha_Portfolio (1).pdf`. Photos were extracted from the PDF. The hero video is `Hero_background_cropped.mp4` with the loading overlay removed (see below).

## Items pending confirmation
- Education: institution and qualification pairing is shown as printed in the PDF (`src/data.ts`).
- Email `aashagod74@gamil.com` is used as supplied. It may need to be `gmail.com`. Change `CONTACT.email` in `src/lib/whatsapp.ts` once confirmed.
- WhatsApp number uses country code 91 (India): `wa.me/918088169903`.

## Notes
- The hero video had a "Loading" progress bar baked into the picture between about 3.1–6.7 s and 10.3–10.7 s. Those segments were cut out and joined with short fades.
- `ashav.mp4` (a product review for a bag brand) is excluded. It is not portfolio work.
- The contact form does not send email. It opens WhatsApp with the enquiry pre-filled for the visitor to send.
