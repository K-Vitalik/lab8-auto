import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { seedFor } from '../data/factories';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

type Pages = {
  loginPage: LoginPage;
  inventoryView: InventoryPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  seedFaker: void;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.open();
    await use(login);
  },
  inventoryView: async ({ page }, use) => { await use(new InventoryPage(page)); },
  inventoryPage: async ({ inventoryView }, use) => {
    await inventoryView.open();
    await use(inventoryView);
  },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  seedFaker: [async ({}, use, testInfo) => {
    faker.seed(seedFor(testInfo.titlePath.join(' > ')));
    await use();
  }, { auto: true }],
});

export { expect };
