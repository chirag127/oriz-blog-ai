// Runs after `next build`:
// 1. Flattens Next.js RSC segment prefetch folders into the dotted file names the client router requests.
// 2. Checks that the Pagefind index exists in out/pagefind (built by the build script, served at /blog/ai/pagefind/).
// 3. Fails above 19,000 output files (Workers static assets allow 20,000 per version).
// 4. Fails when an HTML page points at an unprefixed /_next/ URL (basePath missing).
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const out = resolve(process.cwd(), 'out');
const MAX_FILES = 19_000;

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function allFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? allFiles(full) : [full];
  });
}

const flattened = flattenSegments(out);
console.log(`postbuild: flattened ${flattened} RSC segment files.`);

if (!existsSync(join(out, 'pagefind', 'pagefind.js'))) {
  console.error('postbuild: missing out/pagefind/pagefind.js. Run pagefind before postbuild.');
  process.exit(1);
}

const files = allFiles(out);
const html = files.filter((file) => file.endsWith('.html'));
const bad = html.filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`Unprefixed /_next/ URLs in: ${bad.join(', ')}`);
  process.exit(1);
}
if (files.length > MAX_FILES) {
  console.error(`postbuild: ${files.length} output files is above the ${MAX_FILES} limit.`);
  process.exit(1);
}
console.log(
  `postbuild: ${files.length} output files (limit ${MAX_FILES}), ${html.length} HTML pages, Pagefind index present.`,
);
