import { test, expect } from '@playwright/test';

test('Isadora uses the short title in the register and the full festival name on the case page', async ({
  page,
}) => {
  for (const lang of ['ru', 'en']) {
    await page.goto(`/${lang}/cases/`);
    const title = page.locator('#case-isadora-2026 h3 a');
    await expect(title).toContainText(
      lang === 'ru' ? 'Лаборатория «Внутри/снаружи» на «Айседоре»' : 'Inside/Outside Laboratory at Isadora',
    );
    await title.click();
    await expect(page.locator('#case-context')).toContainText(
      lang === 'ru'
        ? 'XXII Международный фестиваль современной хореографии «Айседора»'
        : '22nd Isadora International Festival of Contemporary Choreography',
    );
  }
});

test('PSYCOACH participation is in the register and MindShow history and ends with the letter', async ({
  page,
}) => {
  for (const lang of ['ru', 'en']) {
    const eventPath = `/${lang}/cases/psycoach-expo-2026/`;
    await page.goto(eventPath);
    const firstGallery = page.locator('#case-gallery');
    const gallery = page.locator('#case-story-gallery');
    await expect(firstGallery.locator('figure[data-media-id]')).toHaveCount(12);
    await expect(gallery.locator('figure[data-media-id]')).toHaveCount(13);
    await expect(
      page.locator('#case-gallery [data-kind="video"], #case-story-gallery [data-kind="video"]'),
    ).toHaveCount(7);
    const letter = gallery.locator('figure[data-representation="document"]');
    await expect(letter).toHaveCount(1);
    await expect(gallery.locator('figure[data-media-id]').last()).toHaveAttribute(
      'data-media-id',
      'psycoach-expo-2026-letter',
    );
    await expect(letter.locator('img')).toBeVisible();
    await page.goto(`/${lang}/works/mindshow/`);
    await expect(page.locator('#work-context [data-case-id="psycoach-expo-2026"] h3 a')).toHaveAttribute(
      'href',
      eventPath,
    );
  }
});

test('full chronology separates contributions, education, research and applications with readable dates', async ({
  page,
}) => {
  for (const lang of ['ru', 'en']) {
    await page.goto(`/${lang}/cases/`);
    await expect(page.locator('#case-psycoach-expo-2026 .case-row__body > p')).toContainText(
      lang === 'ru' ? 'Перформанс из серии MindShow.' : 'A performance from the MindShow series.',
    );
    await expect(page.locator('#case-tavrida-gastro-2025')).toContainText(
      lang === 'ru' ? 'Мозг и вкус' : 'Brain and Taste',
    );
    await expect(page.locator('.case-row')).toHaveCount(52);
    const order = await page
      .locator('#case-events [data-case-id]')
      .evaluateAll((rows) => rows.map((row) => row.getAttribute('data-case-id')));
    for (const [newer, older] of [
      ['shukhov-lab-x-2026', 'psycoach-expo-2026'],
      ['psycoach-expo-2026', 'neurotheatre-2026'],
      ['neurotheatre-2026', 'isadora-2026'],
      ['isadora-2026', 'zaryadye-truth-2026'],
      ['zaryadye-truth-2026', 'festtech-2026'],
      ['festtech-2026', 'cipr-2026'],
      ['cipr-2026', 'tsiolkovsky-2026'],
      ['byob-2026', 'unique-russia-2026'],
      ['frequencies-2025', 'bashkiria-2025'],
      ['wildmint-2025', 'tsiolkovsky-2025'],
      ['gong-fest-2024', 'kod-provincii-2024'],
    ]) {
      expect(order).toContain(newer);
      expect(order).toContain(older);
      expect(order.indexOf(newer)).toBeLessThan(order.indexOf(older));
    }
    await expect(page.locator('#case-zaryadye-truth-2026 .case-row__metadata')).toContainText(
      lang === 'ru' ? /23 октября 2026.*13 декабря 2026/ : /23 October 2026.*13 December 2026/,
    );
    await expect(page.locator('#case-unique-russia-2026 .case-row__metadata')).toContainText(
      lang === 'ru' ? '30 января 2026' : '30 January 2026',
    );
    await expect(page.locator('#case-cipr-2026')).toHaveAttribute('data-participation-status', 'invited');

    for (const slug of ['zaryadye-truth-2026', 'festtech-2026', 'mipt-2025', 'psycoach-expo-2026']) {
      await expect(page.locator(`[data-case-id="${slug}"] h3 a`)).toHaveAttribute(
        'href',
        `/${lang}/cases/${slug}/`,
      );
    }
    await expect(page.locator('[data-case-id="metro-2024"] .case-row__metadata')).toContainText(
      lang === 'ru' ? '19 марта 2025' : '19 March 2025',
    );
    await expect(page.locator('[data-case-id="oktava-2021"]')).toHaveAttribute(
      'data-participation-status',
      'held',
    );
    await expect(page.locator('[data-case-id="oktava-2021"] .case-row__metadata')).toContainText(
      lang === 'ru' ? '12 апреля 2021' : '12 April 2021',
    );
    await expect(page.locator('#case-series')).toHaveCount(0);
    await expect(page.locator('main a[href$="/cases/byob-2019/"]')).toHaveCount(1);
    await expect(page.locator('#case-events [data-case-id="tavrida-ai-2025"]')).toHaveAttribute(
      'data-participation-status',
      'submitted',
    );
    await expect(page.locator('[data-case-id="audi-application-2020"]')).toContainText('2020');
    await expect(page.locator('[data-case-id="lamborghini-tea"] .case-row__metadata')).toContainText(
      lang === 'ru' ? 'Описано к' : 'Reported by',
    );
    await expect(page.locator('[data-case-id="gong-fest-2025"] .case-row__metadata')).toContainText(
      lang === 'ru' ? 'Период события' : 'Event window',
    );
    await expect(page.locator('[data-case-id="hse-2025"] h3 a[href$="/cases/hse-2025/"]')).toHaveCount(1);
    await expect(
      page.locator('[data-case-id="kod-provincii-2024"] h3 a[href$="/cases/kod-provincii-2024/"]'),
    ).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.goto(`/${lang}/education/sound-and-attention/`);
    await expect(page.locator('a[href$="/cases/gong-fest-2025/"]')).toHaveCount(1);
    await page.goto(`/${lang}/education/theatre-of-my-name/`);
    await expect(page.locator('#programme-conditions a[href$="/cases/korablik-2020/"]')).toHaveCount(1);
    await expect(page.locator('#programme-conditions a[href$="/cases/itb-lab-2024/"]')).toHaveCount(1);
  }
});

test('chronology year stays beside the narrative across both themes and all review widths', async ({
  page,
}, testInfo) => {
  await page.goto('/ru/cases/');
  for (const width of [390, 601, 797, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ['dark', 'light']) {
      await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(
        await page.locator('.case-row').evaluateAll((rows) =>
          rows.every((row) => {
            const meta = row.children[0].getBoundingClientRect();
            const narrative = row.children[1].getBoundingClientRect();
            return (
              meta.right <= narrative.left && narrative.width > 0 && row.querySelectorAll('a').length === 1
            );
          }),
        ),
      ).toBe(true);
    }
    if (width === 601 || width === 1440)
      await page.screenshot({ path: `.local-server/history-${testInfo.project.name}-${width}.png` });
  }
});
