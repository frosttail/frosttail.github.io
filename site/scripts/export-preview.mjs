import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const preview = new URL('../../index.html', import.meta.url);
const mediaTypes = {
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function embedAsset(path) {
  const type = mediaTypes[extname(path)];
  if (!type || !/^\/(?:_astro\/|fonts\/|favicon\.svg$)/.test(path) || path.includes('..')) {
    throw new Error(`Unexpected preview asset: ${path}`);
  }

  const asset = readFileSync(new URL(path.slice(1), dist));
  return `data:${type};base64,${asset.toString('base64')}`;
}

const source = readFileSync(new URL('index.html', dist), 'utf8');
const stylesheet = /<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)">/g;

if (!source.match(stylesheet)?.length) {
  throw new Error('The Astro build is missing its bundled stylesheet.');
}

const html = source
  .replace(stylesheet, (_, path) => {
    const css = readFileSync(new URL(path.slice(1), dist), 'utf8');
    const inlineCss = css.replace(/url\(["']?(\/fonts\/[^)"']+)["']?\)/g, (_, font) => (
      `url("${embedAsset(font)}")`
    ));
    return `<style>${inlineCss}</style>`;
  })
  .replace(/(?:\bsrc|\bhref)="\/favicon\.svg"/g, (attribute) => (
    attribute.replace('/favicon.svg', embedAsset('/favicon.svg'))
  ))
  .replace(/ srcset="[^"]*"/g, '')
  .replace(/ sizes="[^"]*"/g, '')
  .replace(/\bsrc="(\/_astro\/[^"]+\.webp)"/g, (_, image) => `src="${embedAsset(image)}"`)
  .replace('href="/" class="logo"', 'href="#top" class="logo"')
  .replace(/<\/head>/, '<!-- Generated from the Astro build with npm run build:preview. --></head>');

if (/\bsrc="\/|rel="stylesheet"|url\(["']?\//.test(html)) {
  throw new Error('The standalone preview still contains a server-relative asset.');
}

writeFileSync(preview, html);
console.log('Updated the standalone preview at the repository root.');
