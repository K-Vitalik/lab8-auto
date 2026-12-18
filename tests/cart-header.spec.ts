import { test, expect } from './fixtures';

test.describe('Варіант 6: компонент кошика в шапці', () => {
  test('Лічильник змінюється 0 → 1 → 2 → 1 → 0', async ({ inventoryPage }) => {
    const cart = inventoryPage.header.cart;
    const first = inventoryPage.product('Sauce Labs Backpack');
    const second = inventoryPage.product('Sauce Labs Bike Light');
    await expect(cart.badge).toHaveCount(0);
    await first.addToCart();
    await expect(cart.badge).toHaveText('1');
    await second.addToCart();
    await expect(cart.badge).toHaveText('2');
    await first.remove();
    await expect(cart.badge).toHaveText('1');
    await second.remove();
    await expect(cart.badge).toHaveCount(0);
  });

  test('Перехід у кошик зберігає товари та лічильник',
    async ({ inventoryPage, cartPage, page }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      await inventoryPage.header.cart.openCart();
      await expect(page).toHaveURL(/cart\.html/);
      await expect(cartPage.title).toHaveText('Your Cart');
      await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
      await expect(cartPage.header.cart.badge).toHaveText('2');
      await cartPage.continueShopping();
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventoryPage.header.cart.badge).toHaveText('2');
    });

  test('Reset App State очищає кошик та прибирає лічильник',
    async ({ inventoryPage, cartPage, page }) => {
      const first = inventoryPage.product('Sauce Labs Backpack');
      const second = inventoryPage.product('Sauce Labs Bike Light');
      await first.addToCart();
      await second.addToCart();
      await expect(inventoryPage.header.cart.badge).toHaveText('2');

      await inventoryPage.header.menu.resetAppState();
      await expect(inventoryPage.header.cart.badge).toHaveCount(0);
      await inventoryPage.header.cart.openCart();
      await expect(page).toHaveURL(/cart\.html/);
      await expect(cartPage.items).toHaveCount(0);
      await expect(cartPage.header.cart.badge).toHaveCount(0);

      await cartPage.continueShopping();
      // Після переходу каталог відображає стан очищеного кошика.
      await expect(inventoryPage.addButtons).toHaveCount(6);
      await expect(inventoryPage.removeButtons).toHaveCount(0);
      await first.addToCart();
      await expect(inventoryPage.header.cart.badge).toHaveText('1');
    });
});
