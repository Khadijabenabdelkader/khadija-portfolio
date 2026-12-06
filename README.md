# Khadija Ben Abdelkader — Portfolio

Responsive React + Vite portfolio with a soft nude, beige, ivory, and black visual style, subtle 3D depth, and scroll-driven animations. No animation libraries: motion is pure CSS plus a few small hooks.

## Run locally

```bash
npm install
npm run dev
npm run build   # production build in dist/
```

## Project structure

```
src/
├─ App.jsx               Entry point: composes the sections
├─ styles.css            Design tokens (palette, fonts) and all styles
├─ data/
│  ├─ profile.js         Links, email, CV paths, navigation
│  ├─ projects.js        All project cards (featured AI projects first)
│  ├─ certifications.js  Certifications (files in public/certification/)
│  └─ skills.js          Skill categories and spoken languages
├─ hooks/useMotion.js    Scroll reveal, parallax, active section, 3D tilt, count-up
└─ components/           Sections, plus Shapes3D (CSS 3D objects) and Dialog (shared modal)
```

## Editing content

- **Add a project:** add an entry to `src/data/projects.js`. Set `featured: true` to show it as a large showcase card. Optional fields: `liveUrl`, `videoUrl` (hover preview and "Watch demo"), `context`, `criteria`, `tools`.
- **Add a certification:** put the PDF in `public/certification/`, render a preview image into `public/images/`, and add an entry to `src/data/certifications.js`.
- **Add a skill:** add an item to a group in `src/data/skills.js`, using either a [devicon](https://devicon.dev) class (`devicon`) or a lucide icon (`Icon`).

## Assets

- CVs: `public/cv/Resume_KhadijaBenAbdelkader.pdf` (English), `public/cv/CV_KhadijaBenAbdelkader.pdf` (French)
- Portraits: `public/images/khadija.jpg` (hero), `public/images/khadija2.png` (About; served as the optimized `khadija2.webp`)
- Certificates: `public/certification/*.pdf` (originals, unchanged); previews in `public/images/cert-*.webp`
- Project screenshots: `public/images/*.webp` (optimized; the original `.png` files are kept)
- Demo videos: `public/videos/*.mp4`

## Accessibility

Animations, parallax, and floating 3D objects respect `prefers-reduced-motion`. The 3D tilt and pointer parallax only run on devices with a mouse. Content stays visible if JavaScript fails. The project details dialog is keyboard accessible (Escape to close, focus is trapped and then restored).
