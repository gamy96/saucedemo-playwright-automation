import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../test-data/customers';
import { BasePage } from './BasePage';

/** Checkout step one: customer information. */
export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';
  protected readonly urlPattern = /\/checkout-step-one\.html$/;
  protected override readonly expectedTitle: string | undefined = 'Checkout: Your Information';

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly errorDismissButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.errorMessage = page.getByTestId('error');
    this.errorDismissButton = page.getByTestId('error-button');
  }

  /** Fills the form. Pass an empty string to leave a field blank. */
  async fillInformation(customer: Customer): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async submit(customer: Customer): Promise<void> {
    await this.fillInformation(customer);
    await this.continue();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
