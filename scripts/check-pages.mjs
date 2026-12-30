import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

// Use the site's URL, independently of the build's NEXT_PUBLIC_BASE_PATH.
// Files inside out/ are served under this prefix on both kinds of Pages URL.
const root = new URL(process.argv[2]);
root.pathname = root.pathname.replace(/\/?$/, '/');
const assets = new Set();

function checkAsset(path, from = root) {
  const url = new URL(path, from);
  assert.equal(url.origin, root.origin, `Unexpected origin for ${path}`);
  assert(url.pathname.startsWith(root.pathname), `Outside ${root.href} — ${path}`);
  const file = decodeURIComponent(url.pathname.slice(root.pathname.length));
  assert(!file.split('/').includes('..'), `Unexpected path — ${path}`);
  if (assets.has(file)) return;
  const stats = statSync('out/' + file, {throwIfNoEntry: false});
  assert(stats?.isFile() && stats.size > 0, `Missing exported asset — ${url.href}`);
  assets.add(file);

  // Webpack can emit root-relative or stylesheet-relative font URLs.
  if (file.endsWith('.css')) {
    const css = readFileSync('out/' + file, 'utf8');
    for (const [, resource] of css.matchAll(/url\(\s*['"]?([^'"\s)]+)/g)) {
      if (!resource.startsWith('data:') && !resource.startsWith('#')) checkAsset(resource, url);
    }
  }
}

const html = readFileSync('out/index.html', 'utf8');
for (const [, path] of html.matchAll(/<(?:script|img|link)\b[^>]*?\s(?:src|href)="([^"]+)"/g)) {
  if (!path.startsWith('data:')) checkAsset(path);
}
for (const ext of ['css', 'js', 'webp', 'svg', 'woff2']) {
  assert([...assets].some(file => file.endsWith('.' + ext)), `Missing .${ext} references`);
}
console.log(`Verified ${assets.size} static assets for ${root.href}`);
