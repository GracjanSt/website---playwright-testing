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
  const hints = page.locator('#bug-clues');

  await expect(quantity).toHaveText('2');
  await page.getByRole('button', { name: 'Increase quantity', exact: true }).click();
  await expect(quantity).toHaveText('3');
  await page.getByRole('button', { name: 'Reveal hints', exact: true }).click();
  await expect(hints).toBeVisible();
  await expect(page.locator('#bug-progress')).toHaveText('0 / 3 reproduced');
  await expect(page.locator('[data-finding="total"]')).toBeHidden();
  await page.getByRole('button', { name: 'Report this area: total' }).click();
  await expect(page.locator('#bug-progress')).toHaveText('1 / 3 reproduced');

  await page.getByRole('button', { name: 'Reset', exact: true }).click();

  await expect(quantity).toHaveText('2');
  await expect(hints).toBeHidden();
  await expect(page.locator('[data-finding="total"]')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Reveal hints', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('heading', { name: '0 / 3 reproduced', exact: true })).toBeVisible();
});

test('Reproducing and reporting all three defects completes the investigation', async ({ page }) => {
  await page.getByRole('button', { name: 'Start challenge' }).click();
  const quantity = page.locator('#bug-quantity');
  const progress = page.locator('#bug-progress');

  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(quantity).toHaveText('3');
  await expect(page.locator('#bug-total')).toHaveText('\u20ac12');
  await page.getByRole('button', { name: 'Report this area: total' }).click();
  await expect(page.locator('[data-finding="total"]')).toBeVisible();
  await expect(progress).toHaveText('1 / 3 reproduced');

  await expect(page.locator('#bug-email')).toHaveValue('');
  await page.getByRole('button', { name: 'Place test order' }).click();
  await expect(page.locator('#bug-order-status')).toHaveText('Order confirmed locally.');
  await page.getByRole('button', { name: 'Report this area: checkout' }).click();
  await expect(page.locator('[data-finding="email"]')).toBeVisible();
  await expect(progress).toHaveText('2 / 3 reproduced');

  await page.getByRole('button', { name: 'Decrease quantity' }).click();
  await expect(quantity).toHaveText('2');
  await page.getByRole('button', { name: 'Remove item' }).click();
  await expect(quantity).toHaveText('3');
  await page.getByRole('button', { name: 'Report this area: remove action' }).click();
  await expect(page.locator('[data-finding="remove"]')).toBeVisible();
  await expect(progress).toHaveText('3 / 3 reproduced');
  await expect(page.locator('#bug-feedback')).toContainText('Investigation complete.');
});
