import { expect, test } from '@playwright/test';

test('case narratives and source claims use event roles and readable provenance in both languages', async ({
  page,
}) => {
  for (const lang of ['ru', 'en']) {
    for (const slug of [
      'tsiolkovsky-festival-2026',
      'tsiolkovsky-laboratory-2025',
      'dano-2025',
      'byob-2026',
    ]) {
      await page.goto(`/${lang}/cases/${slug}/`);
      await expect(page.locator('#case-story .editorial-sections article')).toHaveCount(
        slug === 'tsiolkovsky-festival-2026' ? 3 : 2,
      );
      await expect(page.locator('#case-evidence .provenance')).toHaveCount(1);
      await expect(page.locator('#case-evidence')).not.toContainText('src/content/');
    }
    await page.goto(`/${lang}/cases/`);
    await expect(page.locator('main .case-row')).toHaveCount(51);
    await expect(page.locator('#case-komarovo-2026 h3 a')).toHaveAttribute(
      'href',
      `/${lang}/cases/komarovo-2026/`,
    );
    await expect(page.locator('#case-neurotheatre-2026 h3 a')).toHaveAttribute(
      'href',
      `/${lang}/cases/neurotheatre-2026/`,
    );
    await expect(page.locator('#case-portal-2025 .case-row__metadata')).toContainText('2025');
    await expect(page.locator('#case-portal-2025 .case-row__metadata')).not.toContainText('01-01');
    await expect(page.locator('#case-wildmint-2025 h3 a')).toHaveAttribute(
      'href',
      `/${lang}/cases/wildmint-2025/`,
    );
    await page.goto(`/${lang}/cases/#case-portal-2025`);
    await expect(page).toHaveURL(new RegExp(`/${lang}/cases/#case-portal-2025$`));
    await page.goto(`/${lang}/recognition/`);
    await expect(page.locator('.recognition-card')).toHaveCount(21);
    await expect(page.locator('#recognition-portal-2030-2025 .recognition-card__image')).toBeVisible();
    await expect(page.locator('#recognition-culttech-school-grant-2026')).toHaveClass(
      /recognition-card--text/,
    );
    await expect(
      page.locator('#recognition-culttech-school-grant-2026 .recognition-card__missing'),
    ).toHaveCount(0);
    await expect(page.locator('#recognition-portal-2030-2025')).toContainText(
      lang === 'ru' ? 'Первое место' : 'First prize',
    );
  }
});

test('Komarovo describes a residency and a later theatre concept in both languages', async ({ page }) => {
  for (const lang of ['ru', 'en']) {
    await page.goto(`/${lang}/cases/komarovo-2026/`);
    const main = page.locator('main');
    await expect(main).toContainText(lang === 'ru' ? 'Ольга Арабова' : 'Olga Arabova');
    await expect(main.locator('#case-story')).toContainText(
      lang === 'ru' ? '«Вишнёвый кейс»' : 'The Cherry Case',
    );
    await expect(main.locator('a[href="https://leader-id.ru/events/611928"]')).toBeVisible();
  }
});
