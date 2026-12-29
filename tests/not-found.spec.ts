import { test, expect } from '@playwright/test';

test('A missing page returns 404 and offers a way home', async ({ page }) => {
  const response = await page.goto('subpages/missing-page.html');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Looks like you found a bug!' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL('index.html');
  await expect(page.locator('#site-nav')).toBeVisible();
});

test('The untested feature opens the Easter egg and leads to the QA challenge', async ({ page }) => {
  await page.goto('index.html');
  await page.getByRole('link', { name: /Untested feature/ }).click();
  await expect(page).toHaveURL('you-were-warned');
  await expect(page.getByRole('heading', { name: 'Unexpected behaviour detected.' })).toBeVisible();
  await expect(page.locator('#error-title')).toBeHidden();
  await page.getByRole('link', { name: 'Try QA Challenge' }).click();
  await expect(page).toHaveURL('index.html#qa-lab');
  await expect(page.locator('#bug-challenge')).toBeVisible();
});

for (const [legacy, current] of [
  ['About%20me.html', 'about-me.html'],
  ['Contact.html', 'contact.html'],
  ['Experience.html', 'experience.html'],
  ['Projects.html', 'projects.html'],
  ['Skills.html', 'skills.html'],
]) {
  test(`Legacy URL ${legacy} redirects to ${current} preserving query and fragment`, async ({ page }) => {
    const suffix = '?source=legacy#main';
    await page.goto(`subpages/${legacy}${suffix}`, { waitUntil: 'commit' });
    await expect(page).toHaveURL(`subpages/${current}${suffix}`);
    await expect(page.locator('#site-nav a[aria-current="page"]')).toHaveAttribute('href', `./${current}`);
  });
}
