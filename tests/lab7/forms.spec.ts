import { test, expect } from './fixtures';

test('Dropdown', async ({ dropdown }) => {
  await dropdown.select('2');
  await expect(dropdown.list).toHaveValue('2');
  await expect(dropdown.selected).toHaveText('Option 2');
});
test('Checkboxes', async ({ checkboxes }) => {
  await expect(checkboxes.boxes).toHaveCount(2);
  await checkboxes.setFirstOnly();
  await expect(checkboxes.first).toBeChecked();
  await expect(checkboxes.second).not.toBeChecked();
});
test('Slider', async ({ slider }) => {
  await slider.moveFromStart(3);
  await expect(slider.value).toHaveText('1.5');
});
