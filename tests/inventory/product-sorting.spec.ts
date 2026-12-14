import { test, expect } from '../../fixtures/test-fixtures';
import type { SortOption } from '../../pages/InventoryPage';
import { allProducts } from '../../test-data/products';
import { expectSorted } from '../../utils/assertions';

test.describe('Product sorting', () => {
  test.beforeEach(async ({ loggedInInventory }) => {
    await expect(loggedInInventory.title).toBeVisible();
  });

  test('SORT-01 default order is Name (A to Z)', async ({ inventoryPage }) => {
    await expect(inventoryPage.sortDropdown).toHaveValue('az');
    expectSorted(await inventoryPage.getNames(), 'asc', 'Product names');
  });

  const sortScenarios: Array<{ id: string; option: SortOption; label: string; by: 'name' | 'price'; direction: 'asc' | 'desc' }> = [
    { id: 'SORT-02', option: 'az', label: 'Name (A to Z)', by: 'name', direction: 'asc' },
    { id: 'SORT-03', option: 'za', label: 'Name (Z to A)', by: 'name', direction: 'desc' },
    { id: 'SORT-04', option: 'lohi', label: 'Price (low to high)', by: 'price', direction: 'asc' },
    { id: 'SORT-05', option: 'hilo', label: 'Price (high to low)', by: 'price', direction: 'desc' },
  ];

  for (const scenario of sortScenarios) {
    test(`${scenario.id} sorting by ${scenario.label} reorders the products`, async ({ inventoryPage }) => {
      // Start from a different order so a no-op sort cannot pass by accident.
      await inventoryPage.sortBy(scenario.option === 'za' ? 'az' : 'za');
      await inventoryPage.sortBy(scenario.option);

      await expect(inventoryPage.sortDropdown).toHaveValue(scenario.option);
      if (scenario.by === 'name') {
        await expect.poll(async () => inventoryPage.getNames()).toEqual(
          [...allProducts.map((p) => p.name)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0) * (scenario.direction === 'asc' ? 1 : -1)),
        );
      } else {
        await expect.poll(async () => inventoryPage.getPrices()).toEqual(
          allProducts.map((p) => p.price).sort((a, b) => (scenario.direction === 'asc' ? a - b : b - a)),
        );
      }
    });
  }

  for (const option of ['az', 'za', 'lohi', 'hilo'] as const) {
    test(`SORT-06 prices stay attached to the right product after sorting (${option})`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      await expect(inventoryPage.sortDropdown).toHaveValue(option);
      const pairs = await inventoryPage.getNamePricePairs();
      expect(pairs).toHaveLength(allProducts.length);
      for (const { name, price } of pairs) {
        expect(price, `Price shown for ${name}`).toBe(allProducts.find((p) => p.name === name)?.price);
      }
    });
  }
});
