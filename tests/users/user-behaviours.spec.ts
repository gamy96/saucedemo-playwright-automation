import { test, expect } from '../../fixtures/test-fixtures';
import { messages } from '../../test-data/messages';
import { PRODUCT_COUNT } from '../../test-data/products';
import { users } from '../../test-data/users';

/**
 * Account-specific behaviour. Only behaviour that has been verified is asserted.
 * Anything still under investigation is marked with test.fixme and documented in docs/BUG-REPORTS.md.
 */
test.describe('Test-account behaviour', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('USR-01 locked_out_user stays on the login page', async ({ loginPage }) => {
    await loginPage.loginAs(users.lockedOut);
    await expect(loginPage.errorMessage).toHaveText(messages.login.lockedOut);
  });

  test('USR-02 performance_glitch_user can log in and see the full catalogue', async ({ loginPage, inventoryPage }) => {
    test.slow();
    await loginPage.loginAs(users.performanceGlitch);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(PRODUCT_COUNT);
  });

  test('USR-03 problem_user can log in and see the full catalogue', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAs(users.problem);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(PRODUCT_COUNT);
  });

  test.fixme('USR-04 problem_user: investigate product images, sorting and checkout form behaviour', async () => {
    // Needs manual exploration against the live site before any expected result is asserted.
    // Record findings in docs/BUG-REPORTS.md, then replace this placeholder with real assertions.
  });

  test('USR-05 visual_user can reach the inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAs(users.visual);
    await inventoryPage.expectLoaded();
  });
});
