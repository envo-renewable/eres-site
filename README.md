# ERES website

Website of Envo Renewable Energy Services Pvt. Ltd. (ERES), Guwahati. Built with Astro, hosted on Netlify.

## Run locally
1. Install Node.js 22 (LTS).
2. `npm install` (first time only)
3. `npm run dev`, then open http://localhost:4321
4. `npm run build` builds the site into `dist/`.

## Where things are
| Path | What |
|---|---|
| src/styles/tokens.css | Colours, fonts and spacing |
| src/data/site.ts | Name, contact details, menu, social links |
| src/data/impact.ts | Impact figures and their sources |
| src/data/verticals.ts | The five areas of work |
| src/data/products.ts | Livelihood solutions |
| src/data/stories.ts | Stories from the field |
| src/data/recognition.ts | Awards and partner organisations |
| src/data/approach.ts | How we work |
| src/data/photo-alts.ts | Alt text for photos |
| src/assets/photos/ | Photos (optimised at build time) |
| public/downloads/ | PDF downloads |
| src/pages/ | Pages; `our-work/[slug]` and `stories/[slug]` are templates |

## Deploying
Netlify builds from this repository using `netlify.toml`.
Environment variables: `PUBLIC_GA4_ID`, `PUBLIC_META_PIXEL_ID` and `INDEXING` (see `.env.example`).
Enquiries use Netlify Forms.
