// Stamps the shared partials (src/partials/*.html) into every page in site/,
// then gives every local stylesheet and script link a version tag (?v=...) taken
// from the file's contents, so browsers fetch the new file the moment it changes
// instead of showing an old saved copy.
//
// Each page marks where a partial goes with a pair of comments:
//   <!-- @partial:header --> ... <!-- @end:header -->
// Everything between the markers is replaced. Run this after editing a partial,
// the stylesheet or any script:
//   node tools/stamp.mjs
// The pages stay plain HTML: nothing here runs on the live site.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const partialsDir = join(root, 'src', 'partials');
const siteDir = join(root, 'site');

const partials = Object.fromEntries(
  readdirSync(partialsDir)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace(/\.html$/, ''), readFileSync(join(partialsDir, f), 'utf8').trim()])
);

const versions = new Map();
function version(asset) {
  if (!versions.has(asset)) {
    const file = join(siteDir, asset);
    versions.set(asset, existsSync(file) ? createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 10) : null);
  }
  return versions.get(asset);
}

let changed = 0;
for (const file of readdirSync(siteDir).filter((f) => f.endsWith('.html'))) {
  const path = join(siteDir, file);
  const before = readFileSync(path, 'utf8');
  let after = before.replace(
    /<!-- @partial:([\w-]+) -->[\s\S]*?<!-- @end:\1 -->/g,
    (match, name) => {
      if (!(name in partials)) throw new Error(`${file}: unknown partial "${name}"`);
      return `<!-- @partial:${name} -->\n${partials[name]}\n<!-- @end:${name} -->`;
    }
  );
  after = after.replace(
    /(["'])(assets\/(?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=[\w-]+)?\1/g,
    (match, quote, asset) => {
      const v = version(asset);
      return v ? `${quote}${asset}?v=${v}${quote}` : match;
    }
  );
  if (after !== before) {
    writeFileSync(path, after);
    changed++;
    console.log(`stamped ${file}`);
  }
}
console.log(changed ? `${changed} page(s) updated` : 'all pages already up to date');
for (const [asset, v] of versions) console.log(`  ${asset}  v=${v}`);
