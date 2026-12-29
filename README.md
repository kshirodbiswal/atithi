# Restro — Premium Restaurant Pitch Site

Single-page React app (Vite + Tailwind). No backend required.

## Run locally
1. npm install --legacy-peer-deps   (or yarn install; existing date-fns/react-day-picker versions have a peer dependency mismatch)
2. npm run dev
3. Open the local URL printed by Vite (usually http://localhost:5173)

## Libraries used
react, framer-motion (reveals + 3D tilt), lenis (smooth scroll),
react-fast-marquee (editorial ribbon), sonner (toasts), lucide-react (icons), tailwindcss

## Structure
- index.html               — fonts, meta, favicon, app entry
- favicon.svg              — custom kalash logomark
- src/App.jsx              — Lenis init + section composition + ErrorBoundary
- src/index.css            — design tokens, grain overlay, base styles
- tailwind.config.js       — brand palette + display/odia/deva fonts
- src/lib/scroll.js        — smooth anchor scroll helper
- src/components/
  - Reveal.jsx             — MaskedLines, Reveal, Eyebrow motion helpers
  - Logo.jsx               — SVG brand mark
  - Navbar.jsx             — floating glass capsule nav + mobile drawer
  - Hero.jsx               — kinetic masked headline, arch dish card w/ mouse tilt
  - Marquee.jsx            — slow editorial ribbon
  - Story.jsx              — about/story + metrics
  - MenuSection.jsx        — STAR section: filter tabs, dish cards, detail modal
  - Chef.jsx               — chef feature card
  - Gallery.jsx            — bento gallery
  - Testimonials.jsx       — press quotes
  - Reservation.jsx        — contact-driven reservation + contact hub
  - Footer.jsx             — monumental watermark footer
