import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
});

test('Mobile menu can be opened and closed', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const menuButton = page.locator('button[aria-controls="site-nav"]');

  await expect(navigation).toBeHidden();
  await menuButton.click();
  await expect(navigation).toBeVisible();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await expect(navigation.locator('a')).toHaveCount(6);
  await expect(navigation.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
  await expect(navigation.getByText('Projects', { exact: true })).toBeVisible();
  await expect(navigation.locator('a[href="./subpages/Skills.html"]')).toBeVisible();
  await expect(navigation.getByText('Experience', { exact: true })).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'About me', exact: true })).toBeVisible();
  await expect(navigation.getByText("Let's talk", { exact: true })).toBeVisible();

  await menuButton.click();
  await expect(navigation).toBeHidden();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
});

test('"Escape" closes the menu and restores focus', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const menuButton = page.locator('button[aria-controls="site-nav"]');
  await menuButton.click();

  await page.keyboard.press('Escape');

  await expect(navigation).toBeHidden();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect(menuButton).toBeFocused();
});

test('Mobile menu opens "Projects" and closes after navigation', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const menuButton = page.locator('button[aria-controls="site-nav"]');
  const heading = page.locator('h1');
  await menuButton.click();

  await navigation.getByText('Projects', { exact: true }).click();

  await expect(page).toHaveURL(/\/subpages\/Projects\.html$/);
  await expect(heading).toHaveText('Small builds. Real progress.', { useInnerText: true });
  await expect(navigation).toBeHidden();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
});
