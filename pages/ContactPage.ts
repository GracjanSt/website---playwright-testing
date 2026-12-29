import { type Locator, type Page } from '@playwright/test';

export class ContactPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly messageInput: Locator;
  readonly sendButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email *', exact: true });
    this.messageInput = page.getByRole('textbox', { name: 'Message *', exact: true });
    this.sendButton = page.getByRole('button', { name: 'Send message' });
  }

  async open() {
    await this.page.route('https://formspree.io/**', route => route.abort());
    return this.page.goto('subpages/contact.html');
  }
}
