import { test, expect } from './fixtures';

test('Каталог містить шість товарів', async ({ inventoryPage }) => {
  await expect(inventoryPage.cards).toHaveCount(6);
});

test('Сортування за зростанням ціни', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  await expect.poll(async () => {
    const prices = await inventoryPage.prices();
    return prices.length === 6 && prices.every((v, i) => i === 0 || prices[i - 1] <= v);
  }).toBe(true);
});

test('Додавання товару оновлює лічильник', async ({ inventoryPage }) => {
  await expect(inventoryPage.header.cart.badge).toHaveCount(0);
  await inventoryPage.product('Sauce Labs Backpack').addToCart();
  await expect(inventoryPage.header.cart.badge).toHaveText('1');
});

test('Видалення останнього товару приховує лічильник', async ({ inventoryPage }) => {
  const product = inventoryPage.product('Sauce Labs Bike Light');
  await product.addToCart();
  await expect(inventoryPage.header.cart.badge).toHaveText('1');
  await product.remove();
  await expect(inventoryPage.header.cart.badge).toHaveCount(0);
});
