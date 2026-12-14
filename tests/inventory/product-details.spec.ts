import { test, expect } from '../../fixtures/test-fixtures';
import { allProducts, catalog } from '../../test-data/products';

test.describe('Product details', () => {
  test.beforeEach(async ({ loggedInInventory }) => {
    await expect(loggedInInventory.title).toBeVisible();
  });

  for (const product of allProducts) {
    test(`PDP-01 details page for "${product.name}" matches the inventory`, async ({ inventoryPage, productDetailsPage }) => {
      const listing = (await inventoryPage.getNamePricePairs()).find((p) => p.name === product.name);
      const listedDescriptionIndex = (await inventoryPage.getNames()).indexOf(product.name);
      const listedDescription = (await inventoryPage.getDescriptions())[listedDescriptionIndex];

      await inventoryPage.openProduct(product.name);

      await productDetailsPage.expectLoaded();
      await expect(productDetailsPage.name).toHaveText(product.name);
      await expect(productDetailsPage.description).toHaveText(listedDescription);
      expect(await productDetailsPage.getPrice()).toBe(listing?.price);
    });
  }

  test('PDP-02 back to products returns to the inventory', async ({ inventoryPage, productDetailsPage }) => {
    await inventoryPage.openProduct(catalog.backpack.name);
    await productDetailsPage.expectLoaded();
    await productDetailsPage.backToProducts();
    await inventoryPage.expectLoaded();
  });

  test('PDP-03 a product can be added and removed from its details page', async ({ inventoryPage, productDetailsPage, navigation }) => {
    await inventoryPage.openProduct(catalog.fleeceJacket.name);
    await productDetailsPage.expectLoaded();
    await productDetailsPage.addButton.click();
    await navigation.expectCartCount(1);
    await productDetailsPage.removeButton.click();
    await navigation.expectCartCount(0);
  });

  test('PDP-04 product image loads on the details page', async ({ inventoryPage, productDetailsPage }) => {
    await inventoryPage.openProduct(catalog.bikeLight.name);
    const image = productDetailsPage.image.first();
    await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  });
});
