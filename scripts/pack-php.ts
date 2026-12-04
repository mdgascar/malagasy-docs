/**
 * Packs the PHP ports' sources (every .php file under ports/php/src and ports/address-php/src, the
 * second under an `address/` prefix) into public/php/malagasy-intl.json, a map of relative path →
 * source that the playground's PHP runner writes into php-wasm's filesystem.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SOURCE = join(ROOT, 'ports', 'php', 'src');
const ADDRESS_SOURCE = join(ROOT, 'ports', 'address-php', 'src');
const ADDRESS_PREFIX = 'address/';
const OUT_DIR = join(ROOT, 'public', 'php');

function phpFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return phpFiles(path);
    return entry.name.endsWith('.php') ? [path] : [];
  });
}

function sourcesOf(root: string, prefix: string): [string, string][] {
  return phpFiles(root)
    .sort()
    .map((path) => [`${prefix}${relative(root, path)}`, readFileSync(path, 'utf8')]);
}

const files = Object.fromEntries([
  ...sourcesOf(SOURCE, ''),
  ...sourcesOf(ADDRESS_SOURCE, ADDRESS_PREFIX),
]);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, 'malagasy-intl.json'), JSON.stringify(files));
console.log(
  `Packed ${String(Object.keys(files).length)} PHP files into public/php/malagasy-intl.json`,
);
