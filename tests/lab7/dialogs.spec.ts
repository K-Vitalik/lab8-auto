import { test, expect } from './fixtures';

test('Alert', async ({ dialogs }) => {
  const details = await dialogs.respond('Alert', true);
  expect(details.type).toBe('alert');
  expect(details.message).toBe('I am a JS Alert');
  await expect(dialogs.result).toHaveText('You successfully clicked an alert');
});
test('Confirm cancel', async ({ dialogs }) => {
  await dialogs.respond('Confirm', false);
  await expect(dialogs.result).toHaveText('You clicked: Cancel');
});
test('Prompt', async ({ dialogs }) => {
  await dialogs.respond('Prompt', true, 'Тестове значення');
  await expect(dialogs.result).toHaveText('You entered: Тестове значення');
});
