/** Extra <head> tags from the Mdgascar brand kit: icons, theme colour, link previews. */
import type { StarlightUserConfig } from '@astrojs/starlight/types';

import { ACCENT_INIT_SCRIPT } from './accent.ts';
import { BASE_PATH, BRAND_COLOR, SITE_URL } from './brand.ts';

const FAVICON_SIZE = '192x192';
const SOCIAL_BANNER_WIDTH = '1280';
const SOCIAL_BANNER_HEIGHT = '640';

export const head: NonNullable<StarlightUserConfig['head']> = [
  { tag: 'script', content: ACCENT_INIT_SCRIPT },
  {
    tag: 'link',
    attrs: {
      rel: 'icon',
      type: 'image/png',
      sizes: FAVICON_SIZE,
      href: `${BASE_PATH}/brand/favicon-192.png`,
    },
  },
  {
    tag: 'link',
    attrs: { rel: 'apple-touch-icon', href: `${BASE_PATH}/brand/favicon-180.png` },
  },
  { tag: 'meta', attrs: { name: 'theme-color', content: BRAND_COLOR } },
  { tag: 'meta', attrs: { property: 'og:image', content: `${SITE_URL}/brand/social-banner.png` } },
  { tag: 'meta', attrs: { property: 'og:image:width', content: SOCIAL_BANNER_WIDTH } },
  { tag: 'meta', attrs: { property: 'og:image:height', content: SOCIAL_BANNER_HEIGHT } },
  { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
];
