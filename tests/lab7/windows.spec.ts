import { test, expect } from './fixtures';

test('New window', async ({ windows }) => {
  const tab = await windows.openNewWindow();
  try {
    await expect(tab.heading).toHaveText('New Window');
    await expect(windows.heading).toHaveText('Opening a new window');
  } finally { await tab.close(); }
});
test('Iframe editor', async ({ iframe }) => {
  await expect(iframe.editor).toBeVisible();
  await expect(iframe.editor).toBeEditable();
  await iframe.write('Текст, уведений автотестом');
  await expect(iframe.editor).toHaveText('Текст, уведений автотестом');
});
