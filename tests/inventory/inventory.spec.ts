import { test, expect } from '../../fixtures/test-fixtures';
import { allProducts, catalog, PRODUCT_COUNT } from '../../test-data/products';

test.describe('Product inventory', () => {
  test.beforeEach(async ({ loggedInInventory }) => {
    await expect(loggedInInventory.title).toBeVisible();
  });

  test('INV-01 inventory page loads with the correct title', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('INV-02 all products are displayed', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(PRODUCT_COUNT);
    expect((await inventoryPage.getNames()).sort()).toEqual(allProducts.map((p) => p.name).sort());
  });

  test('INV-03 every product shows a name, description and price', async ({ inventoryPage }) => {
    for (let i = 0; i < PRODUCT_COUNT; i++) {
      const item = inventoryPage.items.nth(i);
      await expect(item.getByTestId('inventory-item-name')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-desc')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(/^\$\d+\.\d{2}$/);
    }
  });

  test('INV-04 displayed prices match the expected catalogue', async ({ inventoryPage }) => {
    const pairs = await inventoryPage.getNamePricePairs();
    for (const product of allProducts) {
      expect(pairs.find((p) => p.name === product.name)?.price, `Price of ${product.name}`).toBe(product.price);
    }
  });

  test('INV-05 product images load for the standard user', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemImages).toHaveCount(PRODUCT_COUNT);
    for (let i = 0; i < PRODUCT_COUNT; i++) {
      const image = inventoryPage.itemImages.nth(i);
      await expect
        .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth), { message: `Image ${i + 1} should load` })
        .toBeGreaterThan(0);
    }
  });

  test('INV-06 a product can be added to and removed from the cart', async ({ inventoryPage, navigation }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await navigation.expectCartCount(1);
    await inventoryPage.removeFromCart(catalog.backpack.slug);
    await navigation.expectCartCount(0);
  });

  test('INV-07 cart badge reflects the number of added products', async ({ inventoryPage, navigation }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await navigation.expectCartCount(1);
    await inventoryPage.addToCart(catalog.bikeLight.slug);
    await navigation.expectCartCount(2);
    await inventoryPage.addToCart(catalog.onesie.slug);
    await navigation.expectCartCount(3);
    await inventoryPage.removeFromCart(catalog.bikeLight.slug);
    await navigation.expectCartCount(2);
  });
});
