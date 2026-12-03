/**
 * Left sidebar: one group per feature (what people want to do), never per technology. Group labels double as the page kicker
 * (see components/PageTitle.astro). French labels are drafts pending native review.
 */
import type { StarlightUserConfig } from '@astrojs/starlight/types';
import { FEATURES } from './modules.ts';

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
    ],
  },
  ...FEATURES.map((feature) => ({
    label: feature.label,
    translations: { fr: feature.fr },
    collapsed: true,
    items: [
      {
        label: 'Usage',
        translations: { fr: 'Utilisation' },
        link: `/docs/${feature.slug}/`,
      },
      ...(feature.slug === 'places'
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
        link: `/docs/${feature.slug}/rules/`,
      },
      {
        label: 'API reference',
        translations: { fr: 'Référence de l’API' },
        link:
          feature.slug === 'places'
            ? '/docs/reference/places/'
            : `/docs/reference/js/${feature.slug}/`,
      },
    ],
  })),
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
  {
    label: 'Project',
    translations: { fr: 'Projet' },
    items: [
      {
        label: 'PHP API',
        translations: { fr: 'API PHP' },
        link: '/docs/reference/php/',
      },
      {
        label: 'One spec, every language',
        translations: { fr: 'Une spécification, tous les langages' },
        link: '/docs/spec/',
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
];
