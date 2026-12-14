import { expect, type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;
  protected abstract readonly urlPattern: RegExp;
  protected readonly expectedTitle: string | undefined = undefined;

  readonly title: Locator;

  constructor(protected readonly page: Page) {
    this.title = page.getByTestId('title');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path, { waitUntil: 'domcontentloaded' });
  }

  /** Web-first assertion that this page is currently displayed. */
  async expectLoaded(timeout = 15_000): Promise<void> {
    await expect(this.page, `Expected to be on ${this.constructor.name}`).toHaveURL(this.urlPattern, { timeout });
    if (this.expectedTitle) {
      await expect(this.title).toHaveText(this.expectedTitle, { timeout });
    }
  }
}
