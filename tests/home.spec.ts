import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
});

test('Title and main content visibility', async ({ page }) => {
  const heading = page.locator('h1');
  const navigation = page.locator('#site-nav');

  await expect(page).toHaveTitle('Gracjan Staszak | QA & Testing');
  await expect(heading).toHaveText('A curious mind. A quality-first approach.', { useInnerText: true });
  await expect(navigation).toBeVisible();
  await expect(page.getByRole('img', { name: 'Gracjan Staszak', exact: true })).toBeVisible();
});

test('"Explore my work" opens Projects', async ({ page }) => {
  const exploreWorkLink = page.getByText('Explore my work');
  const heading = page.locator('h1');

  await exploreWorkLink.click();

  await expect(page).toHaveURL(/\/subpages\/Projects\.html$/);
  await expect(heading).toHaveText('Small builds. Real progress.', { useInnerText: true });
});

test('"Get in touch" opens Contact', async ({ page }) => {
  const contactLink = page.getByText('Get in touch', { exact: true });
  const heading = page.locator('h1');

  await contactLink.click();

  await expect(page).toHaveURL(/\/subpages\/Contact\.html$/);
  await expect(heading).toHaveText('Good things start with a conversation.', { useInnerText: true });
});

test('Profile link opens "About me"', async ({ page }) => {
  const aboutLink = page.getByRole('link', { name: 'A little more about me' });
  const heading = page.locator('h1');

  await aboutLink.click();

  await expect(page).toHaveURL(/\/subpages\/About%20me\.html$/);
  await expect(heading).toHaveText("A tester's mindset. A lore explorer's curiosity.", { useInnerText: true });
});

test("Tester's view can be enabled and disabled", async ({ page }) => {
  const testersViewButton = page.getByRole('button', { name: /Tester's view/ });
  const testersNotes = page.getByLabel("Tester's notes", { exact: true });

  await expect(testersNotes).toBeHidden();
  await testersViewButton.click();
  await expect(testersNotes).toBeVisible();
  await expect(testersViewButton).toHaveAttribute('aria-pressed', 'true');

  await testersViewButton.click();
  await expect(testersNotes).toBeHidden();
  await expect(testersViewButton).toHaveAttribute('aria-pressed', 'false');
});
