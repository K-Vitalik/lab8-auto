import type { Locator } from '@playwright/test';

export class Sidebar {
  private readonly openButton: Locator;
  private readonly resetLink: Locator;
  private readonly closeButton: Locator;

  constructor(root: Locator) {
    this.openButton = root.getByRole('button', { name: 'Open Menu' });
    this.resetLink = root.getByTestId('reset-sidebar-link');
    this.closeButton = root.getByRole('button', { name: 'Close Menu' });
  }

  async resetAppState(): Promise<void> {
    await this.openButton.click();
    await this.resetLink.click();
    await this.closeButton.click();
  }
}
