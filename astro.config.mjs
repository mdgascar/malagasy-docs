// @ts-check
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import starlightLinksValidator from 'starlight-links-validator';
import { defineConfig } from 'astro/config';
import { BASE_PATH, SITE_ORIGIN } from './src/config/brand.ts';
import { head } from './src/config/head.ts';
import { phpWasm } from './src/config/php-wasm.ts';
import { sidebar } from './src/config/sidebar.ts';
import { typeDocPlugin } from './src/config/typedoc.ts';

/** Served from GitHub Pages under /malagasy-docs/. With a custom domain, drop `base`. */
export default defineConfig({
  site: SITE_ORIGIN,
  base: BASE_PATH,
  redirects: {
    '/docs/words/': `${BASE_PATH}/docs/number-words/`,
    '/docs/phone/': `${BASE_PATH}/docs/phone-number/`,
    '/docs/date/': `${BASE_PATH}/docs/date-time/`,
    '/fr/docs/words/': `${BASE_PATH}/fr/docs/number-words/`,
    '/fr/docs/phone/': `${BASE_PATH}/fr/docs/phone-number/`,
    '/fr/docs/date/': `${BASE_PATH}/fr/docs/date-time/`,
  },
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'mdgascar',
      description:
        'Malagasy number words, Madagascar phone numbers, Ariary amounts and dates, the same in every language.',
      logo: {
        light: './src/assets/brand/mark-light.svg',
        dark: './src/assets/brand/mark-dark.svg',
      },
      favicon: '/brand/favicon-32.png',
      head,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        fr: { label: 'Français', lang: 'fr' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/mdgascar/malagasy-docs',
        },
      ],
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/global.css',
      ],
      components: {
        Header: './src/components/Header.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
        Sidebar: './src/components/Sidebar.astro',
      },
      expressiveCode: { defaultProps: { wrap: true } },
      editLink: { baseUrl: 'https://github.com/mdgascar/malagasy-docs/edit/dev/' },
      plugins: [
        typeDocPlugin,
        starlightLinksValidator({
          exclude: [`${BASE_PATH}/play/`, `${BASE_PATH}/fr/play/`],
          errorOnFallbackPages: false,
        }),
      ],
      sidebar,
      routeMiddleware: './src/route-middleware.ts',
    }),
    react(),
  ],
  vite: { plugins: [tailwindcss()], ...phpWasm },
});
