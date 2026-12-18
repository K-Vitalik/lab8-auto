import type { Locator } from '@playwright/test';

export class CartIcon {
  readonly badge: Locator;
  private readonly link: Locator;

  constructor(root: Locator) {
    this.badge = root.getByTestId('shopping-cart-badge');
    this.link = root.getByTestId('shopping-cart-link');
  }

  async openCart(): Promise<void> {
    await this.link.click();
  }
}
