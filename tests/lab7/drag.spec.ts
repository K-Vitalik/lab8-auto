import { test, expect } from './fixtures';

test('Drag A to B', async ({ drag }) => {
  await expect(drag.headingA).toHaveText('A');
  await expect(drag.headingB).toHaveText('B');
  await drag.drag('A');
  await expect(drag.headingA).toHaveText('B');
  await expect(drag.headingB).toHaveText('A');
});
test('Drag B to A', async ({ drag }) => {
  await expect(drag.headingA).toHaveText('A');
  await expect(drag.headingB).toHaveText('B');
  await drag.drag('B');
  await expect(drag.headingA).toHaveText('B');
  await expect(drag.headingB).toHaveText('A');
});
