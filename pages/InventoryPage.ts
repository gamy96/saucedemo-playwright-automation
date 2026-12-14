import { expect, type Locator, type Page } from '@playwright/test';
import { parseMoney } from '../utils/test-helpers';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';
  protected readonly urlPattern = /\/inventory\.html$/;
  protected override readonly expectedTitle: string | undefined = 'Products';

  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemDescriptions: Locator;
  readonly itemPrices: Locator;
  readonly itemImages: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemDescriptions = page.getByTestId('inventory-item-desc');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.itemImages = this.items.getByRole('img');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  addButton(slug: string): Locator {
    return this.page.getByTestId(`add-to-cart-${slug}`);
  }

  removeButton(slug: string): Locator {
    return this.page.getByTestId(`remove-${slug}`);
  }

  async addToCart(slug: string): Promise<void> {
    await this.addButton(slug).click();
    await expect(this.removeButton(slug)).toBeVisible();
  }

  async removeFromCart(slug: string): Promise<void> {
    await this.removeButton(slug).click();
    await expect(this.addButton(slug)).toBeVisible();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async openProduct(name: string): Promise<void> {
    await this.itemNames.filter({ hasText: name }).click();
  }

  async getNames(): Promise<string[]> {
    await expect(this.itemNames.first()).toBeVisible();
    return (await this.itemNames.allTextContents()).map((t) => t.trim());
  }

  async getDescriptions(): Promise<string[]> {
    return (await this.itemDescriptions.allTextContents()).map((t) => t.trim());
  }

  async getPrices(): Promise<number[]> {
    await expect(this.itemPrices.first()).toBeVisible();
    return (await this.itemPrices.allTextContents()).map(parseMoney);
  }

  /** Name -> price pairs as displayed, used to verify sorting keeps data aligned. */
  async getNamePricePairs(): Promise<Array<{ name: string; price: number }>> {
    const [names, prices] = await Promise.all([this.getNames(), this.getPrices()]);
    return names.map((name, i) => ({ name, price: prices[i] }));
  }
}
