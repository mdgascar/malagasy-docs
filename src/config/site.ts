/** Facts shown in the header and footer, read from the pinned port submodules. */
import utilsPackage from '../../ports/js/packages/malagasy-intl/package.json' with { type: 'json' };

const packageVersion: string = utilsPackage.version;
export const versionLabel = `v${packageVersion.split('.').slice(0, 2).join('.')}`;

export const links = {
  github: 'https://github.com/mdgascar',
  spec: 'https://github.com/mdgascar/malagasy-intl-spec',
  js: 'https://github.com/mdgascar/malagasy-intl-js',
  php: 'https://github.com/mdgascar/malagasy-intl-php',
  laravel: 'https://github.com/mdgascar/malagasy-intl-laravel',
  symfony: 'https://github.com/mdgascar/malagasy-intl-symfony',
  addressSpec: 'https://github.com/mdgascar/malagasy-address-spec',
  addressJs: 'https://github.com/mdgascar/malagasy-address-js',
  addressPhp: 'https://github.com/mdgascar/malagasy-address-php',
  docs: 'https://github.com/mdgascar/malagasy-docs',
  npm: 'https://www.npmjs.com/package/@mdgascar/malagasy-intl',
  packagist: 'https://packagist.org/packages/mdgascar/malagasy-intl',
  npmPlaces: 'https://www.npmjs.com/package/@mdgascar/places',
  packagistAddress: 'https://packagist.org/packages/mdgascar/malagasy-address',
} as const;
