/**
 * Fails when a page of the built site links to a page or file of the site that does not exist.
 * Run after `astro build`: `node scripts/check-links.ts`.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BASE_PATH } from '../src/config/brand.ts';

const DIST = 'dist';
const HREF = /href="([^"]+)"/g;
const PAGE_EXTENSION = '.html';
const INDEX = 'index.html';

/** Every HTML file under `folder`. */
function htmlFiles(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(PAGE_EXTENSION) ? [path] : [];
  });
}

/** Whether a site path (without the base) is a built file or page. */
function exists(sitePath: string): boolean {
  const target = join(DIST, sitePath);
  return [target, join(target, INDEX), `${target}${PAGE_EXTENSION}`].some(
    (candidate) => existsSync(candidate) && !candidate.endsWith('/'),
  );
}

/** The internal links of one page that lead nowhere. */
function deadLinks(file: string): string[] {
  const links = [...readFileSync(file, 'utf8').matchAll(HREF)].map((match) => match[1] ?? '');
  return links
    .filter((href) => href.startsWith('/') && !href.startsWith('//'))
    .map((href) => href.replaceAll('&amp;', '&'))
    .filter((href) => {
      const path = href.split(/[#?]/)[0] ?? '';
      return !path.startsWith(BASE_PATH) || !exists(path.slice(BASE_PATH.length));
    });
}

const problems = htmlFiles(DIST).flatMap((file) =>
  deadLinks(file).map((href) => `${file}: ${href}`),
);
if (problems.length > 0) {
  console.error(`Dead links:\n${[...new Set(problems)].join('\n')}`);
  process.exit(1);
}
console.log('Links: every internal link leads to a page or file.');
