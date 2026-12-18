import type { Page, Locator } from '@playwright/test';

export class DragPage {
  private readonly a: Locator;
  private readonly b: Locator;
  readonly headingA: Locator;
  readonly headingB: Locator;
  constructor(private readonly page: Page) {
    this.a = page.locator('#column-a');
    this.b = page.locator('#column-b');
    this.headingA = this.a.locator('header');
    this.headingB = this.b.locator('header');
  }
  async open() { await this.page.goto('/drag_and_drop'); }
  async drag(from: 'A' | 'B') {
    if (from === 'A') await this.a.dragTo(this.b);
    else await this.b.dragTo(this.a);
  }
}
