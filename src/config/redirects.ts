/** Old page addresses that now live under a project: /docs/words/ becomes /docs/intl/number-words/. */
import { BASE_PATH } from './brand.ts';

type Project = 'intl' | 'address';

const LOCALES = ['', '/fr'];
const MODULE_ALIASES = [
  'words',
  'number-words',
  'phone',
  'phone-number',
  'ariary',
  'date',
  'date-time',
];
const RENAMED_MODULES: Readonly<Record<string, string>> = {
  words: 'number-words',
  phone: 'phone-number',
  date: 'date-time',
};
const INTL_PAGES = [
  ...MODULE_ALIASES.flatMap((module) => [module, `${module}/rules`]),
  'installation/using-npm',
  'installation/using-malagasy-intl',
  'installation/using-composer',
  'installation/using-laravel',
  'installation/using-symfony',
  'guides/frameworks',
  'guides/use-cases',
  'guides/one-place-for-settings',
  'guides/cheat-sheet',
  'parsing-and-errors',
  'supported-versions',
  'versioning',
  'changelog',
  'spec',
  'reference/php',
  ...['number-words', 'phone-number', 'ariary', 'date-time'].map(
    (module) => `reference/js/${module}`,
  ),
];
const ADDRESS_PAGES = ['places', 'places/map', 'places/rules', 'reference/places'];

const redirectsFor = (project: Project, pages: readonly string[]): [string, string][] =>
  LOCALES.flatMap((locale) =>
    pages.map((page): [string, string] => {
      const [module = '', ...rest] = page.split('/');
      const renamed = RENAMED_MODULES[module] ?? module;
      return [
        `${locale}/docs/${page}/`,
        `${BASE_PATH}${locale}/docs/${project}/${[renamed, ...rest].join('/')}/`,
      ];
    }),
  );

export const redirects: Record<string, string> = Object.fromEntries([
  ...redirectsFor('intl', INTL_PAGES),
  ...redirectsFor('address', ADDRESS_PAGES),
]);
