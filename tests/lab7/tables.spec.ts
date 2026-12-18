import { test, expect } from './fixtures';

test('Row count', async ({ tables }) => {
  await expect(tables.rows).toHaveCount(4);
});
test('Find Conway', async ({ tables }) => {
  const customer = tables.customer('Conway');
  await expect(customer.email).toHaveText('tconway@earthlink.net');
  await expect(customer.due).toHaveText('$50.00');
});
test('Sort last names', async ({ tables }) => {
  await tables.sortLastNames();
  await expect(tables.lastNames).toHaveCount(4);
  await expect.poll(async () => {
    const names = await tables.names();
    return names.join('|') === [...names].sort().join('|');
  }).toBe(true);
});
test('Total due', async ({ tables }) => {
  await expect(tables.dues).toHaveCount(4);
  await expect.poll(() => tables.totalDue()).toBeCloseTo(251, 2);
});
