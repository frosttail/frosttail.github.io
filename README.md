# Frosttail Portfolio

Astro source for the Frosttail personal portfolio. GitHub Actions builds the
static site in `site/` and publishes the contents of `site/dist/` to GitHub
Pages.

## Requirements

- Node.js 26.12.1
- npm

## Development

```sh
npm --prefix site ci
npm --prefix site run dev
```

## Production build

```sh
npm --prefix site run build
```

Astro writes the production site to `site/dist/`.

## Preview the production build

```sh
npm --prefix site run preview
```

## Format source

```sh
npm --prefix site run format
npm --prefix site run format:check
```

## Deploy to GitHub Pages

Push the source to `main`, then run **Deploy Frosttail to GitHub Pages** from
the GitHub Actions tab. The workflow builds `site/` and deploys only
`site/dist/`.

## Source layout

- `site/src/pages/` contains the home and 404 pages.
- `site/src/components/` contains reusable page components.
- `site/src/data/portfolio.ts` contains portfolio content.
- `site/src/scss/` contains Sass tokens and styles.
- `site/src/assets/` contains optimized source images and SVG icons.
- `site/public/` contains fonts, license files, the favicon, Open Graph art, and public image assets.
- `site/dist/` is generated build output and is ignored by Git.
