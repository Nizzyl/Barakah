// Copies the web app into www/ for the iOS build, leaving out repo and tooling files.
import {cpSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
const SKIP = new Set(['.git', '.github', 'node_modules', 'ios', 'www', 'scripts', 'store', 'package.json', 'package-lock.json',
  'capacitor.config.json', '.gitignore', '.nojekyll', 'sw.js', 'manifest.webmanifest', 'README.md', 'CLAUDE.md']);
rmSync('www', {recursive: true, force: true});
mkdirSync('www');
for (const name of readdirSync('.')) if (!SKIP.has(name)) cpSync(name, 'www/' + name, {recursive: true});
// The installed app has no service worker or web manifest: drop the PWA-only tags.
let html = readFileSync('www/index.html', 'utf8');
const before = html.length;
html = html.replace(/<script>window\.BARAKAH_PWA=1;[^<]*<\/script>\n?/, '')
  .replace(/<link rel="manifest"[^>]*>\n?/, '');
if (html.length === before) throw new Error('PWA tags not found in index.html: check build-www.mjs');
writeFileSync('www/index.html', html);
console.log('www/ ready');
