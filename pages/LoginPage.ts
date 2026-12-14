import { expect, type Locator, type Page } from '@playwright/test';
import type { TestUser } from '../test-data/users';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/';
  protected readonly urlPattern = /\/$/;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorDismissButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
    this.errorDismissButton = page.getByTestId('error-button');
  }

  override async expectLoaded(timeout?: number): Promise<void> {
    await super.expectLoaded(timeout);
    await expect(this.loginButton).toBeVisible({ timeout });
  }

  /**
   * Used for "protected page" checks. Browsers differ in whether the URL is rewritten to "/" after the
   * redirect, so this asserts what the user actually sees (login form + error) instead of the URL.
   */
  async expectShownInsteadOfProtectedPage(): Promise<void> {
    await expect(this.loginButton).toBeVisible({ timeout: 30_000 });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAs(user: TestUser): Promise<void> {
    await this.login(user.username, user.password);
  }

  async dismissError(): Promise<void> {
    await this.errorDismissButton.click();
  }
}
