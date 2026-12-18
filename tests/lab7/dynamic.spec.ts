import { test, expect } from './fixtures';

test('Dynamic loading', async ({ dynamic }) => {
  await dynamic.start();
  await expect(dynamic.finish).toBeVisible({ timeout: 15000 });
  await expect(dynamic.finish).toHaveText('Hello World!');
  await expect(dynamic.loading).toBeHidden();
});
