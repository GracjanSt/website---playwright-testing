import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
});

test('Title and main content visibility', async ({ page }) => {
  const heading = page.locator('h1');
  const navigation = page.locator('#site-nav');

  await expect(page).toHaveTitle('Gracjan Staszak | QA Tester & Test Lead | Playwright');
  await expect(heading).toHaveText('I find what others miss. Before users do.', { useInnerText: true });
  await expect(navigation).toBeVisible();
  await expect(page.getByRole('img', { name: 'Gracjan Staszak', exact: true })).toBeVisible();
});

test('"View tests on GitHub" links to the Playwright repository in a new tab', async ({ page }) => {
  const testsLink = page.getByRole('link', { name: 'View tests on GitHub', exact: true });
  await expect(testsLink).toBeVisible();
  await expect(testsLink).toHaveAttribute('href', 'https://github.com/GracjanSt/website---playwright-testing');
  await expect(testsLink).toHaveAttribute('target', '_blank');
});

test('"Get in touch" opens Contact', async ({ page }) => {
  const contactLink = page.getByText('Get in touch', { exact: true });
  const heading = page.locator('h1');

  await contactLink.click();

  await expect(page).toHaveURL('subpages/contact.html');
  await expect(heading).toHaveText('Good things start with a conversation.', { useInnerText: true });
});

test('"Explore my experience" opens Experience', async ({ page }) => {
  const experienceLink = page.getByRole('link', { name: 'Explore my experience' });
  const heading = page.locator('h1');

  await experienceLink.click();

  await expect(page).toHaveURL('subpages/experience.html');
  await expect(heading).toHaveText('A path shaped by practice.', { useInnerText: true });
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

test('"Try my QA challenge" opens the challenge', async ({ page }) => {
  const challengeLink = page.getByRole('link', { name: 'Try my QA challenge' });
  const challenge = page.locator('#bug-challenge');
  const launchButton = page.locator('#bug-launch');
  const progress = page.locator('#bug-progress');

  await expect(challenge).toBeHidden();

  await challengeLink.click();

  await expect(page).toHaveURL(/#qa-lab$/);
  await expect(challenge).toBeVisible();
  await expect(launchButton).toHaveAttribute('aria-expanded', 'true');
  await expect(launchButton).toHaveText('Close challenge');
  await expect(progress).toHaveText('0 / 3 reproduced');
});
