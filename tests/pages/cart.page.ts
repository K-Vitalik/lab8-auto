import type { Page, Locator } from '@playwright/test';
import { Header } from '../components/header.component';

export class CartPage {
  readonly header: Header;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly title: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.items = page.locator('.cart_item');
    this.itemNames = this.items.getByTestId('inventory-item-name');
    this.title = page.getByTestId('title');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async checkout(): Promise<void> { await this.checkoutButton.click(); }
  async continueShopping(): Promise<void> { await this.continueShoppingButton.click(); }
}
