// Runs after `astro build`.
// Search engines are asked not to index the site unless the environment variable INDEXING=on.
import fs from 'node:fs';

if (process.env.INDEXING === 'on') {
  console.log('[indexing] on');
  process.exit(0);
}
const file = 'dist/_headers';
const rule = '/*\n  X-Robots-Tag: noindex, nofollow\n';
fs.appendFileSync(file, (fs.existsSync(file) ? '\n' : '') + rule);
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log('[indexing] off (noindex)');
