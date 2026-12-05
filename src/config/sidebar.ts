/**
 * Left sidebar: one tree per project, so a reader of one project never sees the other. Each
 * project is a top-level group; the route middleware shows only the group of the current page.
 * Inside a project, pages are grouped by feature (what people want to do), never by technology.
 */
import type { StarlightUserConfig } from '@astrojs/starlight/types';
import { ADDRESS_MODULES, MODULES } from './modules.ts';

type Sidebar = NonNullable<StarlightUserConfig['sidebar']>;
type Group = Sidebar[number];
type Project = 'intl' | 'address';

const CONTRIBUTING_URL = 'https://github.com/mdgascar/.github/blob/main/CONTRIBUTING.md';
type Feature = { slug: string; label: string; fr: string };

const page = (project: Project, path: string): string => `/docs/${project}/${path}`;

function item(label: string, fr: string, link: string): Group {
  return { label, translations: { fr }, link };
}

function featureGroup(project: Project, feature: Feature, apiLink: string): Group {
  const base = page(project, feature.slug);
  return {
    label: feature.label,
    translations: { fr: feature.fr },
    collapsed: false,
    items: [
      item('Usage', 'Utilisation', `${base}/`),
      ...(feature.slug === 'places'
        ? [item('Check on a map', 'Vérifier sur la carte', `${base}/map/`)]
        : []),
      item('API reference', 'Référence de l’API', apiLink),
      item('Rules and sources', 'Règles et sources', `${base}/rules/`),
    ],
  };
}

function projectPages(project: Project, extra: Group[] = []): Group {
  return {
    label: 'About',
    translations: { fr: 'À propos' },
    items: [
      ...extra,
      item(
        'One spec, every language',
        'Une spécification, tous les langages',
        page(project, 'spec/'),
      ),
      item('Supported versions', 'Versions prises en charge', page(project, 'supported-versions/')),
      item('Versioning', 'Versions', page(project, 'versioning/')),
      item('Changelog', 'Journal des modifications', page(project, 'changelog/')),
      item('Contribute', 'Contribuer', CONTRIBUTING_URL),
    ],
  };
}

const intl: Group = {
  label: 'Malagasy Intl',
  items: [
    {
      label: 'Getting started',
      translations: { fr: 'Prise en main' },
      items: [
        item('Overview', 'Vue d’ensemble', page('intl', '')),
        item('Installation', 'Installation', page('intl', 'installation/using-npm/')),
        item('Parsing and errors', 'Analyse et erreurs', page('intl', 'parsing-and-errors/')),
      ],
    },
    ...MODULES.map((module) =>
      featureGroup('intl', module, page('intl', `reference/js/${module.slug}/`)),
    ),
    {
      label: 'Guides',
      translations: { fr: 'Guides' },
      items: [
        item('Frameworks', 'Frameworks', page('intl', 'guides/frameworks/')),
        item('Use cases', 'Cas d’usage', page('intl', 'guides/use-cases/')),
        item('Troubleshooting', 'Dépannage', page('intl', 'guides/troubleshooting/')),
        item('Glossary', 'Glossaire', page('intl', 'guides/glossary/')),
        item(
          'Choose your settings once',
          'Choisir ses réglages une fois',
          page('intl', 'guides/one-place-for-settings/'),
        ),
        item(
          'Which function do I need?',
          'Quelle fonction choisir ?',
          page('intl', 'guides/cheat-sheet/'),
        ),
      ],
    },
    projectPages('intl', [
      item('PHP API', 'API PHP', page('intl', 'reference/php/')),
      item('Upgrading', 'Mise à jour', page('intl', 'upgrading/')),
    ]),
  ],
};

const address: Group = {
  label: 'Malagasy Address',
  items: [
    {
      label: 'Getting started',
      translations: { fr: 'Prise en main' },
      items: [
        item('Overview', 'Vue d’ensemble', page('address', '')),
        item('Installation', 'Installation', page('address', 'installation/')),
      ],
    },
    ...ADDRESS_MODULES.map((module) =>
      featureGroup('address', module, page('address', 'reference/places/')),
    ),
    projectPages('address'),
  ],
};

export const sidebar: Sidebar = [intl, address];
