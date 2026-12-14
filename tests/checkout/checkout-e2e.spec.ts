import { test, expect } from '../../fixtures/test-fixtures';
import { defaultCustomer } from '../../test-data/customers';
import { messages } from '../../test-data/messages';
import { catalog, type Product } from '../../test-data/products';
import { expectMoney } from '../../utils/assertions';
import { sumMoney } from '../../utils/test-helpers';

const scenarios: Array<{ id: string; name: string; selection: Product[] }> = [
  { id: 'E2E-01', name: 'a single product', selection: [catalog.backpack] },
  { id: 'E2E-02', name: 'multiple products', selection: [catalog.backpack, catalog.bikeLight, catalog.fleeceJacket] },
];

test.describe('Checkout - end-to-end purchase', () => {
  for (const scenario of scenarios) {
    test(`${scenario.id} user can complete an order with ${scenario.name}`, async ({
      loggedInInventory,
      navigation,
      cartPage,
      checkoutPage,
      overviewPage,
      completePage,
    }) => {
      const names = scenario.selection.map((p) => p.name).sort();
      const expectedSubtotal = sumMoney(scenario.selection.map((p) => p.price));

      await test.step('Add products to the cart', async () => {
        for (const product of scenario.selection) await loggedInInventory.addToCart(product.slug);
        await navigation.expectCartCount(scenario.selection.length);
      });

      await test.step('Verify the cart contents', async () => {
        await navigation.openCart();
        await cartPage.expectLoaded();
        expect((await cartPage.getNames()).sort()).toEqual(names);
      });

      await test.step('Enter customer information', async () => {
        await cartPage.checkout();
        await checkoutPage.expectLoaded();
        await checkoutPage.submit(defaultCustomer);
      });

      await test.step('Verify the overview and the displayed calculation', async () => {
        await overviewPage.expectLoaded();
        expect((await overviewPage.getNames()).sort()).toEqual(names);

        const itemPrices = await overviewPage.getItemPrices();
        const subtotal = await overviewPage.getSubtotal();
        const tax = await overviewPage.getTax();
        const total = await overviewPage.getTotal();

        expectMoney(sumMoney(itemPrices), expectedSubtotal, 'Sum of item prices');
        expectMoney(subtotal, sumMoney(itemPrices), 'Displayed item total equals the sum of item prices');
        expect(tax, 'Tax should be a positive amount').toBeGreaterThan(0);
        expectMoney(total, sumMoney([subtotal, tax]), 'Displayed total equals item total plus displayed tax');
      });

      await test.step('Finish the order and verify confirmation', async () => {
        await overviewPage.finish();
        await completePage.expectLoaded();
        await expect(completePage.header).toHaveText(messages.checkout.orderComplete);
        await expect(completePage.text).not.toBeEmpty();
        await navigation.expectCartCount(0);
      });

      await test.step('Return to the inventory', async () => {
        await completePage.backHome();
        await loggedInInventory.expectLoaded();
      });
    });
  }

  test('E2E-03 tax is calculated consistently for different baskets', async ({
    loggedInInventory,
    navigation,
    cartPage,
    checkoutPage,
    overviewPage,
  }) => {
    // The tax rate is derived from the application's own display and then checked
    // for consistency between two baskets, rather than assumed in advance.
    await loggedInInventory.addToCart(catalog.fleeceJacket.slug);
    await navigation.openCart();
    await cartPage.checkout();
    await checkoutPage.submit(defaultCustomer);
    await overviewPage.expectLoaded();
    const rateSingle = (await overviewPage.getTax()) / (await overviewPage.getSubtotal());

    await overviewPage.cancel();
    await loggedInInventory.expectLoaded();
    await loggedInInventory.addToCart(catalog.backpack.slug);
    await navigation.openCart();
    await cartPage.checkout();
    await checkoutPage.submit(defaultCustomer);
    await overviewPage.expectLoaded();
    const rateDouble = (await overviewPage.getTax()) / (await overviewPage.getSubtotal());

    // Tax is shown rounded to cents, so allow for rounding differences only.
    expect(Math.abs(rateSingle - rateDouble), 'Effective tax rate should be consistent').toBeLessThan(0.005);
  });
});
