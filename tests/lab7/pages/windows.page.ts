import type { Page, Locator } from '@playwright/test';

export class PopupPage {
  readonly heading: Locator;
  constructor(private readonly page: Page) { this.heading = page.locator('h3'); }
  async close() { await this.page.close(); }
}

export class WindowsPage {
  readonly heading: Locator;
  private readonly link: Locator;
  constructor(private readonly page: Page) {
    this.heading = page.locator('h3');
    this.link = page.getByRole('link', { name: 'Click Here' });
  }
  async open() { await this.page.goto('/windows'); }
  async openNewWindow() {
    const pending = this.page.waitForEvent('popup');
    await this.link.click();
    return new PopupPage(await pending);
  }
}

export class IframePage {
  readonly editor: Locator;
  constructor(private readonly page: Page) {
    this.editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }
  async open() { await this.page.goto('/iframe'); }
  async write(text: string) { await this.editor.fill(text); }
}
