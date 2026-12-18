import type { Page, Locator } from '@playwright/test';

export class DialogsPage {
  readonly result: Locator;
  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
  }
  async open() { await this.page.goto('/javascript_alerts'); }

  async respond(kind: 'Alert' | 'Confirm' | 'Prompt', accept: boolean, input?: string) {
    const button = this.page.getByRole('button', { name: 'Click for JS ' + kind });
    const handled = this.page.waitForEvent('dialog').then(async dialog => {
      const details = { type: dialog.type(), message: dialog.message() };
      if (accept) await dialog.accept(input);
      else await dialog.dismiss();
      return details;
    });
    const [details] = await Promise.all([handled, button.click()]);
    return details;
  }
}
