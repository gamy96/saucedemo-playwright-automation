import { test, expect } from '../../fixtures/test-fixtures';
import { catalog } from '../../test-data/products';
import { reloadPage } from '../../utils/test-helpers';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ loggedInInventory }) => {
    await expect(loggedInInventory.title).toBeVisible();
  });

  test('CART-01 cart can be opened and is empty for a new session', async ({ navigation, cartPage }) => {
    await navigation.openCart();
    await cartPage.expectLoaded();
    await expect(cartPage.items).toHaveCount(0);
    await navigation.expectCartCount(0);
  });

  test('CART-02 one added product appears with the correct name and price', async ({ inventoryPage, navigation, cartPage }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await navigation.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getNames()).toEqual([catalog.backpack.name]);
    expect(await cartPage.getPrices()).toEqual([catalog.backpack.price]);
  });

  test('CART-03 multiple products appear with correct names, prices and badge', async ({ inventoryPage, navigation, cartPage }) => {
    const selection = [catalog.backpack, catalog.bikeLight, catalog.redTShirt];
    for (const product of selection) await inventoryPage.addToCart(product.slug);
    await navigation.expectCartCount(selection.length);

    await navigation.openCart();
    await expect(cartPage.items).toHaveCount(selection.length);
    expect((await cartPage.getNames()).sort()).toEqual(selection.map((p) => p.name).sort());
    expect((await cartPage.getPrices()).sort((a, b) => a - b)).toEqual(selection.map((p) => p.price).sort((a, b) => a - b));
  });

  test('CART-04 a product can be removed from the cart', async ({ inventoryPage, navigation, cartPage }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await inventoryPage.addToCart(catalog.onesie.slug);
    await navigation.openCart();

    await cartPage.remove(catalog.backpack.slug);
    expect(await cartPage.getNames()).toEqual([catalog.onesie.name]);
    await navigation.expectCartCount(1);
  });

  test('CART-05 all products can be removed from the cart', async ({ inventoryPage, navigation, cartPage }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await inventoryPage.addToCart(catalog.fleeceJacket.slug);
    await navigation.openCart();

    await cartPage.remove(catalog.backpack.slug);
    await cartPage.remove(catalog.fleeceJacket.slug);
    await expect(cartPage.items).toHaveCount(0);
    await navigation.expectCartCount(0);
  });

  test('CART-06 continue shopping returns to the inventory and keeps the cart', async ({ inventoryPage, navigation, cartPage }) => {
    await inventoryPage.addToCart(catalog.bikeLight.slug);
    await navigation.openCart();
    await cartPage.continueShopping();
    await inventoryPage.expectLoaded();
    await navigation.expectCartCount(1);
    await expect(inventoryPage.removeButton(catalog.bikeLight.slug)).toBeVisible();
  });

  test('CART-07 checkout button opens checkout step one', async ({ inventoryPage, navigation, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await navigation.openCart();
    await cartPage.checkout();
    await checkoutPage.expectLoaded();
  });

  test('CART-08 cart contents stay consistent while navigating between pages', async ({ inventoryPage, navigation, cartPage, productDetailsPage }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await inventoryPage.addToCart(catalog.boltTShirt.slug);

    await inventoryPage.openProduct(catalog.onesie.name);
    await productDetailsPage.expectLoaded();
    await navigation.expectCartCount(2);
    await productDetailsPage.backToProducts();

    await navigation.openCart();
    expect((await cartPage.getNames()).sort()).toEqual([catalog.backpack.name, catalog.boltTShirt.name].sort());

    await cartPage.continueShopping();
    await navigation.expectCartCount(2);
  });

  test('CART-09 cart contents persist after a page refresh', async ({ page, inventoryPage, navigation, cartPage }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await navigation.openCart();
    await reloadPage(page);
    await cartPage.expectLoaded(30_000);
    expect(await cartPage.getNames()).toEqual([catalog.backpack.name]);
  });
});
