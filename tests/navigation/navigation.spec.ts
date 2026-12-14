import { test, expect } from '../../fixtures/test-fixtures';
import { catalog } from '../../test-data/products';
import { reloadPage } from '../../utils/test-helpers';

test.describe('Navigation and application behaviour', () => {
  test.beforeEach(async ({ loggedInInventory }) => {
    await expect(loggedInInventory.title).toBeVisible();
  });

  test('NAV-01 side menu shows all expected links and can be closed', async ({ navigation }) => {
    await navigation.openMenu();
    await expect(navigation.allItemsLink).toBeVisible();
    await expect(navigation.aboutLink).toBeVisible();
    await expect(navigation.logoutLink).toBeVisible();
    await expect(navigation.resetStateLink).toBeVisible();
    await navigation.closeMenuButton.click();
    await expect(navigation.logoutLink).toBeHidden();
  });

  test('NAV-02 All Items link returns to the inventory from the cart', async ({ navigation, cartPage, inventoryPage }) => {
    await navigation.openCart();
    await cartPage.expectLoaded();
    await navigation.goToAllItems();
    await inventoryPage.expectLoaded();
  });

  test('NAV-03 About link points to the Sauce Labs website', async ({ navigation }) => {
    await navigation.openMenu();
    await expect(navigation.aboutLink).toHaveAttribute('href', /saucelabs\.com/);
  });

  test('NAV-04 Reset App State empties the cart', async ({ inventoryPage, navigation }) => {
    await inventoryPage.addToCart(catalog.backpack.slug);
    await inventoryPage.addToCart(catalog.onesie.slug);
    await navigation.expectCartCount(2);
    await navigation.resetAppState();
    await navigation.expectCartCount(0);
  });

  test('NAV-05 cart icon opens the cart from the inventory', async ({ navigation, cartPage }) => {
    await navigation.openCart();
    await cartPage.expectLoaded();
  });

  test('NAV-06 browser back from product details returns to the inventory', async ({ page, inventoryPage, productDetailsPage }) => {
    await inventoryPage.openProduct(catalog.backpack.name);
    await productDetailsPage.expectLoaded();
    await page.goBack();
    await inventoryPage.expectLoaded();
  });

  test('NAV-07 refresh keeps the user logged in and the cart intact', async ({ page, inventoryPage, navigation }) => {
    await inventoryPage.addToCart(catalog.bikeLight.slug);
    await reloadPage(page);
    await inventoryPage.expectLoaded(30_000);
    await navigation.expectCartCount(1);
  });

  test('NAV-08 logout from a non-inventory page works', async ({ navigation, cartPage, loginPage }) => {
    await navigation.openCart();
    await cartPage.expectLoaded();
    await navigation.logout();
    await loginPage.expectLoaded();
  });
});
