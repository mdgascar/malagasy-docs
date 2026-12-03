/**
 * Each family of libraries has its own character, so a reader sees which one a page belongs to.
 * Intl is the printed ledger: cool graphite, flag green, soft corners, solid rules. Address is
 * the survey map: warm stone, laterite red, sharp corners, dashed boundary rules, mono headings.
 */
import { ADDRESS_MODULES } from './modules.ts';

type Family = 'intl' | 'address';

const ADDRESS_PATH = new RegExp(
  `/docs/(${ADDRESS_MODULES.map((module) => module.slug).join('|')})/`,
);

export function familyOfPath(path: string): Family {
  return ADDRESS_PATH.test(path) ? 'address' : 'intl';
}

const ADDRESS_DARK = {
  '--sl-color-white': '#f5efe8',
  '--sl-color-gray-1': '#d9d1c8',
  '--sl-color-gray-2': '#a39a90',
  '--sl-color-gray-3': '#978e84',
  '--sl-color-gray-4': '#6b635b',
  '--sl-color-gray-5': '#403a34',
  '--sl-color-gray-6': '#1c1815',
  '--sl-color-black': '#12100e',
  '--sl-color-bg-nav': '#0c0a09',
  '--sl-color-bg-sidebar': '#12100e',
  '--sl-color-hairline': '#403a34',
  '--sl-color-hairline-light': '#2d2824',
  '--sl-color-accent-low': '#2b1810',
  '--sl-color-accent': '#ff8a5c',
  '--sl-color-accent-high': '#ffab85',
};

const ADDRESS_LIGHT = {
  '--sl-color-white': '#2a2420',
  '--sl-color-gray-1': '#322b26',
  '--sl-color-gray-2': '#6a5f56',
  '--sl-color-gray-3': '#7b7067',
  '--sl-color-gray-4': '#8f857b',
  '--sl-color-gray-5': '#ddd5cb',
  '--sl-color-gray-6': '#f7f3ee',
  '--sl-color-gray-7': '#fffdfb',
  '--sl-color-black': '#fffdfb',
  '--sl-color-bg-nav': '#f7f3ee',
  '--sl-color-bg-sidebar': '#fffdfb',
  '--sl-color-hairline': '#ddd5cb',
  '--sl-color-hairline-light': '#e9e3db',
  '--sl-color-accent-low': '#ffe9de',
  '--sl-color-accent': '#b4411c',
  '--sl-color-accent-high': '#8f3114',
};

const ADDRESS_SHAPE = {
  '--mg-radius-sm': '0',
  '--mg-radius-md': '0.125rem',
  '--mg-radius-lg': '0.25rem',
  '--mg-rule': 'dashed',
  '--mg-heading-font': 'var(--font-mono)',
  '--mg-heading-tracking': '-0.04em',
  '--mg-active-marker': 'inset 0 0 0 1px var(--sl-color-accent)',
  '--mg-duration': '0ms',
};

function declarations(tokens: Readonly<Record<string, string>>): string {
  return Object.entries(tokens)
    .map(([name, value]) => `${name}:${value}`)
    .join(';');
}

/** Extra specificity (html:root) so the family wins over global.css whatever the load order. */
const ADDRESS_STYLE = [
  `html:root,html::backdrop{${declarations({ ...ADDRESS_DARK, ...ADDRESS_SHAPE })}}`,
  `html:root[data-theme='light'],html[data-theme='light'] ::backdrop{${declarations(ADDRESS_LIGHT)}}`,
].join('\n');

/** CSS that gives a family its own palette, corners, rules and type; none for the default. */
export function familyStyle(family: Family): string | undefined {
  return family === 'address' ? ADDRESS_STYLE : undefined;
}
