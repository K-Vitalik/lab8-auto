import type { Page, Locator } from '@playwright/test';

export class TablesPage {
  readonly rows: Locator;
  readonly lastNames: Locator;
  readonly dues: Locator;
  private readonly lastNameHeader: Locator;
  constructor(private readonly page: Page) {
    const table = page.locator('#table1');
    this.rows = table.locator('tbody tr');
    this.lastNames = table.locator('tbody tr td:first-child');
    this.dues = table.locator('tbody tr td:nth-child(4)');
    this.lastNameHeader = table.getByRole('columnheader', { name: 'Last Name' });
  }
  async open() { await this.page.goto('/tables'); }
  customer(lastName: string) {
    const row = this.rows.filter({ hasText: lastName });
    return { email: row.locator('td').nth(2), due: row.locator('td').nth(3) };
  }
  async sortLastNames() { await this.lastNameHeader.click(); }
  async names() { return this.lastNames.allTextContents(); }
  async totalDue() {
    return (await this.dues.allTextContents())
      .reduce((sum, x) => sum + Number(x.replace('$', '')), 0);
  }
}
