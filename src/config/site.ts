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
  docs: 'https://github.com/mdgascar/malagasy-intl-docs',
  npm: 'https://www.npmjs.com/package/@mdgascar/malagasy-intl',
  packagist: 'https://packagist.org/packages/mdgascar/malagasy-intl',
} as const;
