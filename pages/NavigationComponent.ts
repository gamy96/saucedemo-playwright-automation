import { expect, type Locator, type Page } from '@playwright/test';

/** Header shared by all authenticated pages: burger menu, cart link and cart badge. */
export class NavigationComponent {
  readonly menuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetStateLink: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
    this.allItemsLink = page.getByTestId('inventory-sidebar-link');
    this.aboutLink = page.getByTestId('about-sidebar-link');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.resetStateLink = page.getByTestId('reset-sidebar-link');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async openMenu(): Promise<void> {
    // The first click can be ignored if the page has not finished starting up, so retry it,
    // but only while the menu is still closed (a second click on an open menu would close it).
    await expect(async () => {
      if (!(await this.closeMenuButton.isVisible())) {
        await this.menuButton.click();
      }
      await expect(this.closeMenuButton).toBeVisible({ timeout: 3_000 });
    }).toPass({ timeout: 20_000 });
    await expect(this.logoutLink).toBeVisible();
  }

  async goToAllItems(): Promise<void> {
    await this.openMenu();
    await this.allItemsLink.click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.resetStateLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async expectCartCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge, 'Cart badge should not be shown for an empty cart').toHaveCount(0);
    } else {
      await expect(this.cartBadge, `Cart badge should show ${count}`).toHaveText(String(count));
    }
  }
}
