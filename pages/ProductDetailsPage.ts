import { expect, type Locator, type Page } from '@playwright/test';
import { parseMoney } from '../utils/test-helpers';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  protected readonly path = '/inventory-item.html';
  protected readonly urlPattern = /\/inventory-item\.html\?id=\d+/;

  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly image: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    this.name = page.getByTestId('inventory-item-name');
    this.description = page.getByTestId('inventory-item-desc');
    this.price = page.getByTestId('inventory-item-price');
    this.image = page.getByRole('img');
    this.backButton = page.getByTestId('back-to-products');
  }

  async gotoProduct(detailsId: number): Promise<void> {
    await this.page.goto(`${this.path}?id=${detailsId}`, { waitUntil: 'domcontentloaded' });
  }

  /** On the details page SauceDemo uses generic ids ("add-to-cart" / "remove"), not slug-based ones. */
  readonly addButton: Locator = this.page.getByTestId('add-to-cart');
  readonly removeButton: Locator = this.page.getByTestId('remove');

  override async expectLoaded(timeout?: number): Promise<void> {
    await super.expectLoaded(timeout);
    // The details view has a "Back to products" button; the inventory list does not.
    // This avoids matching leftover inventory elements during the client-side transition.
    await expect(this.backButton).toBeVisible();
  }

  async getPrice(): Promise<number> {
    return parseMoney(await this.price.innerText());
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
