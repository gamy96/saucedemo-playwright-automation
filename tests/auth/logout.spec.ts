import { test, expect } from '../../fixtures/test-fixtures';
import { messages } from '../../test-data/messages';

test.describe('Authentication - logout', () => {
  test('AUTH-14 user can log out and is returned to the login page', async ({ loggedInInventory, navigation, loginPage }) => {
    await expect(loggedInInventory.title).toBeVisible();
    await navigation.logout();
    await loginPage.expectLoaded();
  });

  test('AUTH-15 login form is empty after logging out', async ({ loggedInInventory, navigation, loginPage }) => {
    await expect(loggedInInventory.title).toBeVisible();
    await navigation.logout();
    await loginPage.expectLoaded();
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
  });

  for (const path of ['/inventory.html', '/cart.html', '/checkout-step-one.html']) {
    test(`AUTH-16 ${path} is not accessible after logout`, async ({ page, loggedInInventory, navigation, loginPage }) => {
      await expect(loggedInInventory.title).toBeVisible();
      await navigation.logout();
      await loginPage.expectLoaded();

      await page.goto(path, { waitUntil: 'commit' });
      await loginPage.expectShownInsteadOfProtectedPage();
      await expect(loginPage.errorMessage).toHaveText(messages.login.protectedPage);
      await expect(loggedInInventory.items).toHaveCount(0);
    });
  }
});
