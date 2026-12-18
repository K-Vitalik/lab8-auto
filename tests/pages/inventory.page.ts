import type { Page, Locator } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductCard } from '../components/product-card.component';

export class InventoryPage {
  readonly header: Header;
  readonly cards: Locator;
  readonly title: Locator;
  readonly addButtons: Locator;
  readonly removeButtons: Locator;
  private readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.cards = page.locator('.inventory_item');
    this.title = page.getByTestId('title');
    this.addButtons = this.cards.getByRole('button', { name: 'Add to cart' });
    this.removeButtons = this.cards.getByRole('button', { name: 'Remove' });
    this.sort = page.getByTestId('product-sort-container');
  }

  async open(): Promise<void> { await this.page.goto('/inventory.html'); }
  async reload(): Promise<void> { await this.page.reload(); }

  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({
      has: this.page.getByText(name, { exact: true }),
    }));
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sort.selectOption(option);
  }

  async prices(): Promise<number[]> {
    return (await this.cards.getByTestId('inventory-item-price').allTextContents())
      .map(t => Number(t.replace('$', '')));
  }
}
