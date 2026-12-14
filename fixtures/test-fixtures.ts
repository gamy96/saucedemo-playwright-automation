import { test as base } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { NavigationComponent } from '../pages/NavigationComponent';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { users } from '../test-data/users';

/** Third-party requests (analytics, trackers) are irrelevant to the tests and can slow page loads. */
const isThirdParty = (requestUrl: string, baseUrl: string | undefined): boolean => {
  if (!baseUrl) return false;
  const host = new URL(requestUrl).hostname;
  const appHost = new URL(baseUrl).hostname.replace(/^www\./, '');
  return !host.endsWith(appHost) && !['localhost', '127.0.0.1'].includes(host);
};

interface PageFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  overviewPage: CheckoutOverviewPage;
  completePage: CheckoutCompletePage;
  navigation: NavigationComponent;
  /** Inventory page after signing in as the standard user via the UI. */
  loggedInInventory: InventoryPage;
}

export const test = base.extend<PageFixtures>({
  page: async ({ page, baseURL }, use) => {
    await page.route(/^https?:/, (route) =>
      isThirdParty(route.request().url(), baseURL) ? route.abort() : route.continue(),
    );
    await use(page);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  overviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  completePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
  navigation: async ({ page }, use) => use(new NavigationComponent(page)),
  loggedInInventory: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();
    await loginPage.loginAs(users.standard);
    await inventoryPage.expectLoaded();
    await use(inventoryPage);
  },
});

export { expect } from '@playwright/test';
