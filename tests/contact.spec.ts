import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';

test.beforeEach(async ({ page }) => {
  const contact = new ContactPage(page);
  await contact.open();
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
