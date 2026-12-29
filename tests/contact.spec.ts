import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';

test.beforeEach(async ({ page }) => {
  const contact = new ContactPage(page);
  const response = await contact.open();
  expect(response?.status()).toBe(200);
});

test('Empty form - displays required field errors', async ({ page }) => {
  const contact = new ContactPage(page);
  const emailError = page.locator('#emailError');
  const messageError = page.locator('#messageError');
  const confirmation = page.getByRole('dialog');

  await contact.sendButton.click();

  await expect(emailError).toHaveText('Email is required.');
  await expect(messageError).toHaveText('Message is required.');
  await expect(contact.emailInput).toBeFocused();
  await expect(confirmation).toBeHidden();
});

test('Invalid email - rejected', async ({ page }) => {
  const contact = new ContactPage(page);
  const emailError = page.locator('#emailError');
  const messageError = page.locator('#messageError');
  const confirmation = page.getByRole('dialog');
  await contact.emailInput.fill('invalid-email');
  await contact.messageInput.fill('This is a regression test.');

  await contact.sendButton.click();

  await expect(emailError).toHaveText('Please enter a valid email address.');
  await expect(messageError).toBeEmpty();
  await expect(confirmation).toBeHidden();
});

test('Message - always required', async ({ page }) => {
  const contact = new ContactPage(page);
  const emailError = page.locator('#emailError');
  const messageError = page.locator('#messageError');
  const confirmation = page.getByRole('dialog');
  await contact.emailInput.fill('tester@example.com');

  await contact.sendButton.click();

  await expect(emailError).toBeEmpty();
  await expect(messageError).toHaveText('Message is required.');
  await expect(contact.messageInput).toBeFocused();
  await expect(confirmation).toBeHidden();
});

test('Spaces alone - not qualify as a message', async ({ page }) => {
  const contact = new ContactPage(page);
  const messageError = page.locator('#messageError');
  const confirmation = page.getByRole('dialog');
  await contact.emailInput.fill('tester@example.com');
  await contact.messageInput.fill('   ');

  await contact.sendButton.click();

  await expect(messageError).toHaveText('Message is required.');
  await expect(confirmation).toBeHidden();
});

test('Failed request - keeps the draft and does not show success', async ({ page }) => {
  const contact = new ContactPage(page);
  const messageError = page.locator('#messageError');
  const confirmation = page.getByRole('dialog');
  await contact.emailInput.fill('tester@example.com');
  await contact.messageInput.fill('This message must not be sent.');

  await contact.sendButton.click();

  await expect(messageError).toHaveText('There was a problem sending your message. Please try again later.');
  await expect(contact.emailInput).toHaveValue('tester@example.com');
  await expect(contact.messageInput).toHaveValue('This message must not be sent.');
  await expect(contact.sendButton).toBeEnabled();
  await expect(confirmation).toBeHidden();
});

test('Successful submission clears the form and returns focus after confirmation', async ({ page }) => {
  const contact = new ContactPage(page);
  await page.route('https://formspree.io/**', route => route.fulfill({ json: { ok: true } }));
  await contact.emailInput.fill('tester@example.com');
  await contact.messageInput.fill('Mocked submission.');
  await contact.sendButton.click();

  const confirmation = page.getByRole('dialog', { name: 'Thank you for reaching out.' });
  await expect(confirmation).toBeVisible();
  await expect(contact.emailInput).toHaveValue('');
  await expect(contact.messageInput).toHaveValue('');
  await confirmation.getByRole('button', { name: 'Back to the website' }).click();
  await expect(confirmation).toBeHidden();
  await expect(contact.sendButton).toBeFocused();
});

test('A second submission is ignored while the first request is pending', async ({ page }) => {
  const contact = new ContactPage(page);
  const form = page.locator('form#contactForm');
  let submissions = 0;
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  await page.route('https://formspree.io/**', async route => {
    if (route.request().method() === 'POST') submissions++;
    await pending;
    await route.fulfill({ json: { ok: true } });
  });
  await contact.emailInput.fill('tester@example.com');
  await contact.messageInput.fill('Only one request.');
  try {
    await contact.sendButton.click();
    await expect.poll(() => submissions).toBe(1);
    await expect(form).toHaveAttribute('aria-busy', 'true');
    await expect(form.getByRole('button', { name: 'Sending...' })).toBeDisabled();
    await form.dispatchEvent('submit', { cancelable: true });
  } finally {
    release();
  }
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(submissions).toBe(1);
});
