import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { LoginPage } from './pages/login.page';
import { USERS } from './data/users';

setup('Збереження стану автентифікації', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(USERS.standard, USERS.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await mkdir('.auth', { recursive: true });
  await page.context().storageState({ path: '.auth/standard.json' });
});
