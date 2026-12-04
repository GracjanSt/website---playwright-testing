import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
  const navigation = page.locator('#site-nav');
  await navigation.getByRole('link', { name: 'Projects', exact: true }).click();
});

test('"Mondrian project" link opens the project', async ({ page }) => {
  const newTabPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Explore the project', exact: true }).click();
  const projectPage = await newTabPromise;

  await expect(projectPage).toHaveURL(/\/projects\/Mondrian\.html$/);
  await expect(projectPage.getByRole('heading', { level: 1 })).toHaveText('Simple shapes. Endless possibilities.', { useInnerText: true });
});

test('"Reading list" link opens the comic book project', async ({ page }) => {
  const newTabPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'View the reading list', exact: true }).click();
  const projectPage = await newTabPromise;

  await expect(projectPage).toHaveURL(/\/projects\/Comic%20Books%20ranking\.html$/);
  await expect(projectPage.getByRole('heading', { level: 1 })).toHaveText('Four stories. Worth your time.', { useInnerText: true });
});

test('"Invitation" link opens the birthday project', async ({ page }) => {
  const newTabPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open the invitation', exact: true }).click();
  const projectPage = await newTabPromise;

  await expect(projectPage).toHaveURL(/\/projects\/Birthday%20invite\.html$/);
  await expect(projectPage.getByRole('heading', { level: 1 })).toHaveText("It's my birthday. You're invited!", { useInnerText: true });
});
