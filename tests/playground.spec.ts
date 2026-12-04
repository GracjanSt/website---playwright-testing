import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
});

test('"Challenge" can be opened and closed', async ({ page }) => {
  const challenge = page.locator('#bug-challenge');

  await expect(challenge).toBeHidden();
  await page.getByRole('button', { name: 'Start challenge', exact: true }).click();
  await expect(challenge).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Archive card pack' })).toBeVisible();

  await page.getByRole('button', { name: 'Close challenge', exact: true }).click();
  await expect(challenge).toBeHidden();
});

test('"Reset" restores the initial quantity and hides hints', async ({ page }) => {
  await page.getByRole('button', { name: 'Start challenge', exact: true }).click();
  const quantity = page.locator('#bug-quantity');
  const calculationHint = page.locator('[data-finding="total"]');

  await expect(quantity).toHaveText('2');
  await page.getByRole('button', { name: 'Increase quantity', exact: true }).click();
  await expect(quantity).toHaveText('3');
  await page.getByRole('button', { name: 'Reveal hints', exact: true }).click();
  await expect(calculationHint).toBeVisible();

  await page.getByRole('button', { name: 'Reset', exact: true }).click();

  await expect(quantity).toHaveText('2');
  await expect(calculationHint).toBeHidden();
  await expect(page.getByRole('button', { name: 'Reveal hints', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('heading', { name: '0 / 3 reproduced', exact: true })).toBeVisible();
});
