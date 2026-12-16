# Stichting CLIR

The bilingual foundation site uses Eleventy and Tailwind CSS. English is at `/` and Dutch is at `/nl/`. Edit both versions in [the language data](src/_data/languages.json).

## Build locally

Run `npm ci` followed by `npm run build`. The generated site is in `_site/`. To serve it locally and watch for changes, run `npm run dev`.

## Static hosting

Publish the contents of `_site/` using your host's static deployment workflow. For a GitHub Pages project URL such as `https://example.github.io/stichting/`, build with `ELEVENTY_PATH_PREFIX=/stichting/ npm run build`. Use the default prefix for a root or custom-domain deployment.
