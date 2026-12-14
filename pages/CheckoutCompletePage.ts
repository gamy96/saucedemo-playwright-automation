import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  protected readonly path = '/checkout-complete.html';
  protected readonly urlPattern = /\/checkout-complete\.html$/;
  protected override readonly expectedTitle: string | undefined = 'Checkout: Complete!';

  readonly header: Locator;
  readonly text: Locator;
  readonly image: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.getByTestId('complete-header');
    this.text = page.getByTestId('complete-text');
    this.image = page.getByTestId('pony-express');
    this.backHomeButton = page.getByTestId('back-to-products');
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
