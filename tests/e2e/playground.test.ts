import { expect, test, type Page } from '@playwright/test';
import { toHash } from '../../src/playground/share.ts';
import type { LanguageId, ModuleId } from '../../src/playground/types.ts';

const WORDS_OUTPUT = 'iraika amby roapolo';
const NOT_RUN_YET = 'Run the code';
const AUTO_RUN_GRACE_MS = 1500;
const TIMER_GRACE_MS = 1500;
const HYDRATION_RETRY_MS = 1000;
const LOOP_STOP_MS = 10_000;
const PHP_BOOT_MS = 90_000;
const PHP_TEST_MS = 120_000;
const TIMER_DELAY_MS = 800;
const MODULE_PICKER = '#play-module';
const INVALID_AMOUNT = '1.5';
const VALID_AMOUNT = '1.500 Ar';
const AMOUNT_WORDS = 'dimanjato sy arivo ariary';

const PLAYGROUND_ISLAND = 'astro-island[component-url*="Playground"]:not([ssr])';

/** Waits until the playground is interactive, so a click on Run is never lost. */
async function waitForHydration(page: Page): Promise<void> {
  await expect(page.locator(PLAYGROUND_ISLAND)).toHaveCount(1);
}

/** A share link: the playground opens with this code and waits for Run. */
function playUrl(language: LanguageId, module: ModuleId, code: string): string {
  return `play/${toHash({ language, module, code })}`;
}

test('runs the JavaScript starter for every module', async ({ page }) => {
  const expected = {
    words: WORDS_OUTPUT,
    phone: 'UNKNOWN_OPERATOR',
    ariary: AMOUNT_WORDS,
    date: 'Alatsinainy 23 Novambra 2026',
    places: 'Antananarivo Atsimondrano, Analamanga',
  };
  await page.goto('play/');
  const output = page.getByTestId('output');
  await expect(output).toContainText(WORDS_OUTPUT);
  for (const [module, text] of Object.entries(expected)) {
    await page.selectOption(MODULE_PICKER, module);
    await expect(output).toContainText(text);
  }
});

test('a share link restores the code', async ({ page, context }) => {
  await page.goto('play/');
  await expect(page.getByTestId('output')).toContainText(WORDS_OUTPUT);
  await page.selectOption(MODULE_PICKER, 'date');
  await expect(page.getByTestId('output')).toContainText('Jona');
  const shared = await context.newPage();
  await shared.goto(page.url());
  await expect(shared.locator(MODULE_PICKER)).toHaveValue('date');
  await shared.getByRole('button', { name: 'Run' }).click();
  await expect(shared.getByTestId('output')).toContainText('Jona');
});

test('code from a share link waits for Run', async ({ page }) => {
  await page.goto(playUrl('js', 'words', "console.log('from a link');\n"));
  await expect(page.getByTestId('output')).toContainText(NOT_RUN_YET);
  await page.waitForTimeout(AUTO_RUN_GRACE_MS);
  await expect(page.getByTestId('output')).not.toContainText('from a link');
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(page.getByTestId('output')).toContainText('from a link');
});

test('a run does not see timers left by the previous run', async ({ page }) => {
  await page.goto(
    playUrl(
      'js',
      'words',
      `setTimeout(() => console.log('late'), ${String(TIMER_DELAY_MS)});\nconsole.log('first');\n`,
    ),
  );
  await waitForHydration(page);
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(page.getByTestId('output')).toContainText('first');
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(page.getByTestId('output')).toContainText('first');
  await page.waitForTimeout(TIMER_GRACE_MS);
  await expect(page.getByTestId('output')).not.toContainText('late');
});

test('shows the spec error code of an uncaught error', async ({ page }) => {
  const code = `import { parseAriary } from '@mdgascar/ariary';\n\nparseAriary('${INVALID_AMOUNT}');\n`;
  await page.goto(playUrl('js', 'ariary', code));
  await waitForHydration(page);
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(page.getByTestId('error')).toContainText('INVALID_FORMAT');
});

test('stops an infinite loop', async ({ page }) => {
  await page.goto(playUrl('js', 'words', 'while (true) {}\n'));
  await waitForHydration(page);
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(page.getByTestId('error')).toContainText('Stopped after', { timeout: LOOP_STOP_MS });
});

test('the playground UI is translated', async ({ page }) => {
  await page.goto('fr/play/');
  await expect(page.getByRole('button', { name: 'Exécuter' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
});

test('accessible names follow the page language', async ({ page }) => {
  await page.goto('fr/play/');
  await expect(page.getByRole('radiogroup', { name: 'Langage' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Code' })).toBeVisible();
});

test('a Try it widget updates and opens the playground', async ({ page }) => {
  await page.goto('docs/ariary/');
  const result = page.getByTestId('try-result').first();
  const input = page.getByRole('textbox', { name: 'Input' }).first();
  await input.scrollIntoViewIfNeeded();
  await expect(async () => {
    await input.fill(INVALID_AMOUNT);
    await expect(result).toHaveText('INVALID_FORMAT', { timeout: HYDRATION_RETRY_MS });
  }).toPass();
  await input.fill(VALID_AMOUNT);
  await expect(result).toContainText(AMOUNT_WORDS);
  await page
    .getByRole('link', { name: /Open in the playground/ })
    .first()
    .click();
  await expect(async () => {
    await page.getByRole('button', { name: 'Run' }).click();
    await expect(page.getByTestId('output')).toContainText('1 500 Ar', {
      timeout: HYDRATION_RETRY_MS,
    });
  }).toPass();
});

test.describe('PHP', () => {
  test.setTimeout(PHP_TEST_MS);

  test('prints the same results as JavaScript for every module', async ({ page }) => {
    await page.goto('play/');
    const output = page.getByTestId('output');
    await expect(output).toContainText(WORDS_OUTPUT);
    for (const module of ['words', 'phone', 'ariary', 'date', 'places']) {
      await page.getByRole('radio', { name: 'JavaScript' }).click();
      await page.selectOption(MODULE_PICKER, module);
      await expect(output).not.toContainText(NOT_RUN_YET);
      await expect(page.getByText(/^Ran in/)).toBeVisible();
      const javascript = (await output.innerText()).trim();

      await page.getByRole('radio', { name: 'PHP' }).click();
      await expect
        .poll(async () => (await output.innerText()).trim(), { timeout: PHP_BOOT_MS })
        .toBe(javascript);
    }
  });

  test('reports the spec error code of an uncaught exception', async ({ page }) => {
    const code = `<?php\n\nuse Mdgascar\\MalagasyIntl\\Ariary\\Ariary;\n\necho Ariary::parse('${INVALID_AMOUNT}')->amount;\n`;
    await page.goto(playUrl('php', 'ariary', code));
    await waitForHydration(page);
    await page.getByRole('button', { name: 'Run' }).click();
    await expect(page.getByTestId('error')).toContainText('INVALID_FORMAT', {
      timeout: PHP_BOOT_MS,
    });
  });
});
