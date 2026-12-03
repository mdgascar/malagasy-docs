/**
 * Left sidebar: grouped like tailwindcss.com/docs. Group labels double as the page kicker
 * (see components/PageTitle.astro). French labels are drafts pending native review.
 */
import type { StarlightUserConfig } from '@astrojs/starlight/types';
import { FAMILIES, MODULES } from './modules.ts';

type Sidebar = NonNullable<StarlightUserConfig['sidebar']>;

export const sidebar: Sidebar = [
  {
    label: 'Getting started',
    translations: { fr: 'Prise en main' },
    items: [
      {
        label: 'Installation',
        translations: { fr: 'Installation' },
        link: '/docs/installation/using-npm/',
      },
      {
        label: 'Parsing and errors',
        translations: { fr: 'Analyse et erreurs' },
        link: '/docs/parsing-and-errors/',
      },
      {
        label: 'Supported versions',
        translations: { fr: 'Versions prises en charge' },
        link: '/docs/supported-versions/',
      },
      {
        label: 'Versioning',
        translations: { fr: 'Versions' },
        link: '/docs/versioning/',
      },
      {
        label: 'Changelog',
        translations: { fr: 'Journal des modifications' },
        link: '/docs/changelog/',
      },
    ],
  },
  {
    label: 'Guides',
    translations: { fr: 'Guides' },
    items: [
      {
        label: 'Frameworks',
        translations: { fr: 'Frameworks' },
        link: '/docs/guides/frameworks/',
      },
      {
        label: 'Use cases',
        translations: { fr: 'Cas d’usage' },
        link: '/docs/guides/use-cases/',
      },
      {
        label: 'Choose your settings once',
        translations: { fr: 'Choisir ses réglages une fois' },
        link: '/docs/guides/one-place-for-settings/',
      },
      {
        label: 'Which function do I need?',
        translations: { fr: 'Quelle fonction choisir ?' },
        link: '/docs/guides/cheat-sheet/',
      },
    ],
  },
  ...FAMILIES.map((family) => ({
    label: family.label,
    translations: { fr: family.fr },
    items: family.modules.map((module) => ({
      label: module.label,
      translations: { fr: module.fr },
      collapsed: true,
      items: [
        {
          label: 'Usage',
          translations: { fr: 'Utilisation' },
          link: `/docs/${module.slug}/`,
        },
        ...(module.slug === 'places'
          ? [
              {
                label: 'Check on a map',
                translations: { fr: 'Vérifier sur la carte' },
                link: '/docs/places/map/',
              },
            ]
          : []),
        {
          label: 'Rules and sources',
          translations: { fr: 'Règles et sources' },
          link: `/docs/${module.slug}/rules/`,
        },
      ],
    })),
  })),
  {
    label: 'Reference',
    translations: { fr: 'Référence' },
    items: [
      {
        label: 'JavaScript API',
        translations: { fr: 'API JavaScript' },
        items: MODULES.map((module) => ({
          label: `@mdgascar/${module.slug}`,
          link: `/docs/reference/js/${module.slug}/`,
        })),
      },
      {
        label: 'Places API',
        translations: { fr: 'API Lieux' },
        link: '/docs/reference/places/',
      },
      {
        label: 'PHP API',
        translations: { fr: 'API PHP' },
        link: '/docs/reference/php/',
      },
    ],
  },
  {
    label: 'Spec',
    translations: { fr: 'Spécification' },
    items: [
      {
        label: 'One spec, every language',
        translations: { fr: 'Une spécification, tous les langages' },
        link: '/docs/spec/',
      },
    ],
  },
];
