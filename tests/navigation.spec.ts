import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
});

test('navigation opens "Projects"', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const projectsLink = navigation.getByRole('link', { name: 'Projects', exact: true });
  const heading = page.locator('h1');

  await projectsLink.click();

  await expect(page).toHaveURL(/\/subpages\/Projects\.html$/);
  await expect(heading).toHaveText('Small builds. Real progress.', { useInnerText: true });
  await expect(projectsLink).toHaveAttribute('aria-current', 'page');
});

test('navigation opens "Skills"', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const skillsLink = navigation.getByRole('link', { name: 'Skills', exact: true });
  const heading = page.locator('h1');

  await skillsLink.click();

  await expect(page).toHaveURL(/\/subpages\/Skills\.html$/);
  await expect(heading).toHaveText('Good tools. Better together.', { useInnerText: true });
  await expect(skillsLink).toHaveAttribute('aria-current', 'page');
});

test('navigation opens "Experience"', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const experienceLink = navigation.getByRole('link', { name: 'Experience', exact: true });
  const heading = page.locator('h1');

  await experienceLink.click();

  await expect(page).toHaveURL(/\/subpages\/Experience\.html$/);
  await expect(heading).toHaveText('A path shaped by practice.', { useInnerText: true });
  await expect(experienceLink).toHaveAttribute('aria-current', 'page');
});

test('navigation opens "About me"', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const aboutLink = navigation.getByRole('link', { name: 'About me', exact: true });
  const heading = page.locator('h1');

  await aboutLink.click();

  await expect(page).toHaveURL(/\/subpages\/About%20me\.html$/);
  await expect(heading).toHaveText("A tester's mindset. A lore explorer's curiosity.", { useInnerText: true });
  await expect(aboutLink).toHaveAttribute('aria-current', 'page');
});

test('navigation opens "Contact"', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const contactLink = navigation.getByRole('link', { name: "Let's talk", exact: true });
  const heading = page.locator('h1');

  await contactLink.click();

  await expect(page).toHaveURL(/\/subpages\/Contact\.html$/);
  await expect(heading).toHaveText('Good things start with a conversation.', { useInnerText: true });
  await expect(contactLink).toHaveAttribute('aria-current', 'page');
});

test('"Home" returns from a subpage', async ({ page }) => {
  const navigation = page.locator('#site-nav');
  const projectsLink = navigation.getByRole('link', { name: 'Projects', exact: true });
  const homeLink = navigation.getByRole('link', { name: 'Home', exact: true });
  const heading = page.locator('h1');
  await projectsLink.click();

  await homeLink.click();

  await expect(page).toHaveURL(/\/index\.html$/);
  await expect(heading).toHaveText('A curious mind. A quality-first approach.', { useInnerText: true });
  await expect(homeLink).toHaveAttribute('aria-current', 'page');
});
