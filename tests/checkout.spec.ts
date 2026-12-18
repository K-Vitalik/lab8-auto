import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test('Оформлення замовлення завершується подякою',
  async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.header.cart.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

test('Порожнє прізвище блокує оформлення',
  async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.cart.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));
    await expect(checkoutPage.error).toContainText(/Last Name is required/);
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
  });
