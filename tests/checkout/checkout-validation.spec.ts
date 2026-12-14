import { test, expect } from '../../fixtures/test-fixtures';
import { defaultCustomer } from '../../test-data/customers';
import { messages } from '../../test-data/messages';
import { catalog } from '../../test-data/products';

test.describe('Checkout - form validation and cancellation', () => {
  test.beforeEach(async ({ loggedInInventory, navigation, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(catalog.backpack.slug);
    await navigation.openCart();
    await cartPage.checkout();
    await checkoutPage.expectLoaded();
  });

  const invalidForms = [
    { id: 'CHK-01', name: 'first name', form: { ...defaultCustomer, firstName: '' }, error: messages.checkout.firstNameRequired },
    { id: 'CHK-02', name: 'last name', form: { ...defaultCustomer, lastName: '' }, error: messages.checkout.lastNameRequired },
    { id: 'CHK-03', name: 'postal code', form: { ...defaultCustomer, postalCode: '' }, error: messages.checkout.postalCodeRequired },
    { id: 'CHK-04', name: 'all fields', form: { firstName: '', lastName: '', postalCode: '' }, error: messages.checkout.firstNameRequired },
  ];

  for (const scenario of invalidForms) {
    test(`${scenario.id} checkout is blocked when ${scenario.name} is missing`, async ({ checkoutPage }) => {
      await checkoutPage.submit(scenario.form);
      await expect(checkoutPage.errorMessage).toHaveText(scenario.error);
      await checkoutPage.expectLoaded();
    });
  }

  test('CHK-05 validation error can be dismissed', async ({ checkoutPage }) => {
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toBeVisible();
    await checkoutPage.errorDismissButton.click();
    await expect(checkoutPage.errorMessage).toBeHidden();
  });

  test('CHK-06 cancel on the information step returns to the cart with items intact', async ({ checkoutPage, cartPage, navigation }) => {
    await checkoutPage.cancel();
    await cartPage.expectLoaded();
    expect(await cartPage.getNames()).toEqual([catalog.backpack.name]);
    await navigation.expectCartCount(1);
  });

  test('CHK-07 valid information moves to the overview step', async ({ checkoutPage, overviewPage }) => {
    await checkoutPage.submit(defaultCustomer);
    await overviewPage.expectLoaded();
  });

  test('CHK-08 cancel on the overview step returns to the inventory', async ({ checkoutPage, overviewPage, inventoryPage }) => {
    await checkoutPage.submit(defaultCustomer);
    await overviewPage.expectLoaded();
    await overviewPage.cancel();
    await inventoryPage.expectLoaded();
  });
});
