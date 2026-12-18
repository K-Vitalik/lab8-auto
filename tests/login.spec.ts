import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Вхід до системи', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('Успішний вхід', async ({ loginPage, inventoryView, page }) => {
    await loginPage.loginAs(USERS.standard, USERS.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryView.title).toHaveText('Products');
  });

  test('Заблокований користувач', async ({ loginPage, page }) => {
    await loginPage.loginAs(USERS.locked, USERS.password);
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('Порожні поля', async ({ loginPage, page }) => {
    await loginPage.loginAs('', '');
    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('Повільний вхід з автоматичним очікуванням', async ({ loginPage, page }) => {
    await loginPage.loginAs(USERS.slow, USERS.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
