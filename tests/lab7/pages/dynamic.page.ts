import type { Page, Locator } from '@playwright/test';

export class DynamicPage {
  private readonly startButton: Locator;
  readonly finish: Locator;
  readonly loading: Locator;
  constructor(private readonly page: Page) {
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.finish = page.locator('#finish');
    this.loading = page.locator('#loading');
  }
  async open() { await this.page.goto('/dynamic_loading/2'); }
  async start() { await this.startButton.click(); }
}
