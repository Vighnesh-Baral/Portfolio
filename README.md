# Vighnesh Baral | Portfolio

A personal portfolio built with React, TypeScript, Vite, Tailwind CSS and React Three Fiber.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Personal details to configure

Edit `src/data/site.ts` and add the verified destinations for:

- `email`
- `githubUrl`
- `linkedinUrl`
- `resumeUrl`

Leave any value empty until the correct destination is ready. Contact and social links are intentionally not fabricated.

## Content notes

- Project case studies distinguish dataset counts, software test coverage and predictive model metrics. PitchIQ v2.5 results are reported with their limitations; F1 predictive accuracy is not claimed because the current repository README does not publish a final holdout score.
- Creative category covers are abstract visual treatments, not representations of uploaded artwork. The video-editing page now embeds the supplied Typography, Mographs and Flow videos from Google Drive. Graphic-design and 3D galleries remain ready for original artwork.
- The 3D hero is lazy-loaded and has a visual fallback for environments without WebGL.
- The Photoshop Posters gallery contains four supplied original poster images, optimised as WebP assets. Illustrator Artboards have not yet been populated.

## Project case-study routes

The project cards on the homepage link to these React Router routes. Each case study now includes original product screenshots, an embedded Google Drive demonstration player, a GitHub repository link, architecture notes, modelling methodology and evaluation context:

- `/projects/grand-prix-predictor`
- `/projects/premier-league-predictor`

Run locally with `npm install` and `npm run dev`. Use the homepage project cards to open each case study. Direct URL entry is supported by the Vite development server. For production hosting, configure the host to rewrite unknown paths to `index.html` so BrowserRouter routes work on refresh.

## Creative portfolio routes

- `/creative/graphic-design`: Illustrator Artboards and Photoshop Posters
- `/creative/video-editing`: Typography, Mographs and Flow
- `/creative/3d-projects`: Blender and Unreal Engine

The Video Editing page embeds five Google Drive videos across Typography, Mographs and Flow. The Photoshop Posters category displays four supplied poster artworks. Illustrator Artboards remain unpopulated. The 3D Projects page displays a simple Coming Soon notice until Blender and Unreal Engine work is ready.

## Interactive case-study workflow

The project detail pages include an accessible workflow explorer inspired by the Vercel reference template's interactive developer-experience step panel. It uses the portfolio's existing project workflow descriptions; it does not present simulated activity or invented model metrics as live data.

## Project media

- Grand Prix Predictor: 3 supplied screenshots and a Google Drive embedded demo.
- PitchIQ: 4 supplied screenshots and a Google Drive embedded demo.
- Creative video editing: 2 Typography videos, 2 Mographs videos and 1 Flow video, all embedded from Google Drive.
- All seven videos are hosted externally in Google Drive and are not included in the Vercel deployment bundle. The player uses Google Drive's preview iframe; each file must be shared as **Anyone with the link (Viewer permission)**. Google Drive controls, sign-in prompts, cookie policies and playback restrictions remain subject to Google's service behavior. Test each embed in a signed-out browser before launch.
- Original application screenshots are stored in `public/projects/`; the four Photoshop posters are stored in `public/creative/photoshop/`. See `MEDIA-ASSETS.md` for the video and artwork map.
- The Vercel rewrite configuration is already present in `vercel.json` for React Router deep links.
