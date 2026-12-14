import { test, expect } from '../../fixtures/test-fixtures';
import { messages } from '../../test-data/messages';
import { loginCapableUsers, users } from '../../test-data/users';
import { reloadPage } from '../../utils/test-helpers';

test.describe('Authentication - login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.expectLoaded();
  });

  test('AUTH-01 standard user can log in and lands on the inventory page', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAs(users.standard);
    await inventoryPage.expectLoaded();
  });

  const invalidLogins = [
    { id: 'AUTH-02', name: 'an invalid username', username: 'not_a_user', password: users.standard.password, error: messages.login.mismatch },
    { id: 'AUTH-03', name: 'an invalid password', username: users.standard.username, password: 'wrong_password', error: messages.login.mismatch },
    { id: 'AUTH-04', name: 'an incorrect username and password', username: 'not_a_user', password: 'wrong_password', error: messages.login.mismatch },
    { id: 'AUTH-05', name: 'an empty username', username: '', password: users.standard.password, error: messages.login.usernameRequired },
    { id: 'AUTH-06', name: 'an empty password', username: users.standard.username, password: '', error: messages.login.passwordRequired },
    { id: 'AUTH-07', name: 'both fields empty', username: '', password: '', error: messages.login.usernameRequired },
  ];

  for (const scenario of invalidLogins) {
    test(`${scenario.id} login is rejected with ${scenario.name}`, async ({ loginPage }) => {
      await loginPage.login(scenario.username, scenario.password);
      await expect(loginPage.errorMessage).toHaveText(scenario.error);
      await loginPage.expectLoaded();
    });
  }

  test('AUTH-08 locked-out user cannot log in and sees a lock-out message', async ({ loginPage }) => {
    await loginPage.loginAs(users.lockedOut);
    await expect(loginPage.errorMessage).toHaveText(messages.login.lockedOut);
    await loginPage.expectLoaded();
  });

  test('AUTH-09 login error message can be dismissed', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toBeVisible();
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).toBeHidden();
  });

  for (const user of loginCapableUsers) {
    test(`AUTH-10 ${user.username} can log in`, async ({ loginPage, inventoryPage }) => {
      test.slow(user.key === 'performanceGlitch', 'This account is documented to respond slowly');
      await loginPage.loginAs(user);
      await inventoryPage.expectLoaded();
    });
  }

  test('AUTH-11 protected page cannot be opened without logging in', async ({ page, loginPage, inventoryPage }) => {
    await page.goto('/inventory.html', { waitUntil: 'commit' });
    await loginPage.expectShownInsteadOfProtectedPage();
    await expect(loginPage.errorMessage).toHaveText(messages.login.protectedPage);
    await expect(inventoryPage.items).toHaveCount(0);
  });

  test('AUTH-12 session survives a page refresh', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.loginAs(users.standard);
    await inventoryPage.expectLoaded();
    await reloadPage(page);
    await inventoryPage.expectLoaded(30_000);
  });

  test('AUTH-13 password input is masked', async ({ loginPage }) => {
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
});
