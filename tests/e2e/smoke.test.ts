import { expect, test } from '@playwright/test';

const MODULE_SLUGS = ['number-words', 'phone-number', 'ariary', 'date-time'];
const INSTALL_STEPS = 4;
const locales = [
  { prefix: '', lang: 'en' },
  { prefix: 'fr/', lang: 'fr' },
];

for (const { prefix, lang } of locales) {
  test(`installation page renders in ${lang}`, async ({ page }) => {
    await page.goto(`${prefix}docs/intl/installation/using-npm/`);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.mg-kicker')).toBeVisible();
    await expect(page.locator('.sl-steps > li')).toHaveCount(INSTALL_STEPS);
  });
}

test('install methods link to each other', async ({ page }) => {
  await page.goto('docs/intl/installation/using-npm/');
  await page.getByRole('link', { name: /Using Composer/ }).click();
  await expect(page).toHaveURL(/using-composer\/$/);
  await expect(page.getByRole('link', { name: /Using Composer/ })).toHaveAttribute(
    'aria-current',
    'page',
  );
});

test('header links to the projects and the playground', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the header nav is in the mobile menu');
  await page.goto('');
  const nav = page.getByRole('navigation', { name: 'Site' });
  await nav.getByRole('link', { name: 'Play' }).click();
  await expect(page).toHaveURL(/\/play\/$/);
  await page.goBack();
  await nav.getByText('Project').hover();
  await nav.getByRole('link', { name: 'Address' }).click();
  await expect(page).toHaveURL(/\/docs\/address\/$/);
});

for (const module of MODULE_SLUGS) {
  test(`${module}: usage page, rules page and JS reference`, async ({ page }) => {
    await page.goto(`docs/intl/${module}/`);
    await expect(page.locator('.mg-kicker')).toHaveText('Malagasy Intl');
    await expect(page.locator('table.mg-api tr').first()).toBeVisible();

    await page.goto(`docs/intl/${module}/rules/`);
    await expect(page.getByRole('heading', { level: 2, name: 'Rules' })).toBeVisible();

    await page.goto(`docs/intl/reference/js/${module}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(`@mdgascar/${module}`);
  });
}

test('the language tab choice is shared across code blocks', async ({ page }) => {
  await page.goto('docs/intl/ariary/');
  await page.getByRole('tab', { name: 'PHP' }).first().click();
  await expect(page.getByText('Ariary::fromInt(1500)->spell()').first()).toBeVisible();
});

test('translated pages are written in their language', async ({ page }) => {
  await page.goto('fr/docs/intl/installation/using-composer/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Premiers pas avec malagasy-intl pour PHP',
  );
  await expect(page.getByRole('link', { name: /Avec Composer/ })).toHaveAttribute(
    'aria-current',
    'page',
  );
});

test('untranslated pages fall back to English with a notice', async ({ page }) => {
  await page.goto('fr/docs/intl/reference/js/ariary/');
  await expect(
    page.getByText('Ce contenu n’est pas encore disponible dans votre langue.'),
  ).toBeVisible();
});

test('the landing shows pictures of real results', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Malagasy numbers, phones, money and dates, in your own language',
  );
  const show = page.getByRole('region', { name: 'See it work' });
  await expect(show.getByText('150 000 Ar')).toBeVisible();
  await expect(show.getByText('Alatsinainy 23 Novambra 2026')).toBeVisible();
  const stories = page.getByRole('region', { name: 'Where people use it' });
  await expect(stories.getByText('Tsena Kely')).toBeVisible();
});

test('the guides show every framework and use case', async ({ page }) => {
  await page.goto('docs/intl/guides/frameworks/');
  for (const name of ['React', 'Vue', 'Angular', 'Svelte', 'Laravel', 'Symfony']) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await page.goto('docs/intl/guides/use-cases/');
  await expect(page.getByText('UNKNOWN_OPERATOR', { exact: false })).toBeVisible();
  await expect(page.getByText('telo safatsiroa', { exact: false })).toBeVisible();
});

const LIVE_PULL_TITLE = 'feat: a pull request that only exists in the live answer';
const LIVE_MERGED_TOTAL = 4321;
const LIVE_EVENT = {
  type: 'PullRequestEvent',
  actor: { login: 'someone', avatar_url: 'https://avatars.githubusercontent.com/u/1' },
  repo: { name: 'mdgascar/malagasy-intl-js' },
  created_at: '2026-12-04T10:00:00Z',
  payload: {
    action: 'closed',
    pull_request: {
      title: LIVE_PULL_TITLE,
      html_url: 'https://github.com/x',
      number: 7,
      merged: true,
    },
  },
};

test('the community block refreshes from the live GitHub answer', async ({ page }) => {
  await page.route('https://api.github.com/**', (route) => {
    const url = route.request().url();
    const body = url.includes('/events')
      ? [LIVE_EVENT]
      : url.includes('/search/')
        ? { total_count: LIVE_MERGED_TOTAL }
        : [];
    return route.fulfill({ json: body, headers: { 'access-control-allow-origin': '*' } });
  });
  await page.goto('');
  const community = page.getByRole('region', { name: 'Built in the open' });
  await expect(community.getByText(LIVE_PULL_TITLE)).toBeVisible();
  await expect(community.getByText('Merged', { exact: true })).toBeVisible();
  await expect(community.getByText('4,321').first()).toBeVisible();
});

test('the landing cards answer what the visitor types', async ({ page }) => {
  await page.goto('');
  const show = page.getByRole('region', { name: 'See it work' });
  await show.getByRole('textbox', { name: 'Ariary amounts' }).fill('1500');
  await expect(show.getByText('dimanjato sy arivo ariary')).toBeVisible();
  await show.getByRole('textbox', { name: 'Phone numbers' }).fill('0321234567');
  await expect(show.getByText('Orange Madagascar')).toBeVisible();
  await show.getByRole('textbox', { name: 'Number words' }).fill('21');
  await expect(show.locator('[data-number-blocks] li')).not.toHaveCount(0);
  await show.getByLabel('Times of day').fill('420');
  await expect(show.locator('[data-clock]')).toHaveText('7:00');
});

const BAD_AMOUNT = '1500009j0';
const BAD_AMOUNT_CODE = 'INVALID_FORMAT';

test('the landing amount card shows the library error for text that is not an amount', async ({
  page,
}) => {
  await page.goto('');
  const show = page.getByRole('region', { name: 'See it work' });
  const amount = show.getByRole('textbox', { name: 'Ariary amounts' });
  await amount.fill(BAD_AMOUNT);
  await expect(show.locator('[data-money-big]')).toHaveText(BAD_AMOUNT_CODE);
  await expect(amount).toHaveAttribute('aria-invalid', 'true');
});

const MOBILE_WIDTH = 390;
const MOBILE_HEIGHT = 800;
const MENU_LINKS = ['Malagasy Intl', 'Malagasy Address', 'Play', 'Places explorer'];

for (const path of ['', 'play/', 'map/']) {
  test(`the menu on a phone reaches the site, language and theme: ${path || 'landing'}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: MOBILE_WIDTH, height: MOBILE_HEIGHT });
    await page.goto(path);
    await page.locator('summary[aria-label="Menu"]').first().click();
    const menu = page.locator('[data-site-menu]').first();
    for (const name of MENU_LINKS) await expect(menu.getByRole('link', { name })).toBeVisible();
    await expect(menu.getByRole('link', { name: 'Français' })).toBeVisible();
    await menu.getByRole('button', { name: 'Dark' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
}

test('the sidebar menu on a phone also lists the site links', async ({ page }) => {
  await page.setViewportSize({ width: MOBILE_WIDTH, height: MOBILE_HEIGHT });
  await page.goto('docs/intl/number-words/');
  await page.getByRole('button', { name: /menu/i }).first().click();
  const links = page.locator('.mg-mobile-links');
  for (const name of MENU_LINKS) await expect(links.getByRole('link', { name })).toBeAttached();
});
