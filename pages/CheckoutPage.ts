import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly confirmationHeading: Locator;
  readonly dispatchMessage: Locator;
  readonly backHomeButton: Locator;
  readonly errorAlert: Locator;
  readonly checkoutItems: Locator;
  readonly checkoutItemNames: Locator;
  readonly checkoutItemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByLabel('First Name');
    this.lastNameInput = page.getByLabel('Last Name');
    this.postalCodeInput = page.getByLabel('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.subtotalLabel = page.getByText(/Item total:/);
    this.taxLabel = page.getByText(/Tax:/);
    this.totalLabel = page.getByText(/Total:/);
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.dispatchMessage = page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
    this.errorAlert = page.getByRole('alert');
    this.checkoutItems = page.locator('.cart_item');
    this.checkoutItemNames = this.checkoutItems.locator('.inventory_item_name');
    this.checkoutItemPrices = this.checkoutItems.locator('.inventory_item_price');
  }

  async fillFirstName(value: string): Promise<void> {
    await this.firstNameInput.fill(value);
  }

  async fillLastName(value: string): Promise<void> {
    await this.lastNameInput.fill(value);
  }

  async fillPostalCode(value: string): Promise<void> {
    await this.postalCodeInput.fill(value);
  }

  async fillCustomerDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillFirstName(firstName);
    await this.fillLastName(lastName);
    await this.fillPostalCode(postalCode);
  }

  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  async cancelCheckout(): Promise<void> {
    await this.cancelButton.click();
  }

  async getSubtotal(): Promise<number> {
    await expect(this.subtotalLabel).toBeVisible();
    return parseMoneyLabel(await this.subtotalLabel.textContent(), 'Item total');
  }

  async getTax(): Promise<number> {
    await expect(this.taxLabel).toBeVisible();
    return parseMoneyLabel(await this.taxLabel.textContent(), 'Tax');
  }

  async getFinalTotal(): Promise<number> {
    await expect(this.totalLabel).toBeVisible();
    return parseMoneyLabel(await this.totalLabel.textContent(), 'Total');
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async verifyOrderConfirmation(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete.html$/);
    await expect(this.confirmationHeading).toBeVisible();
    await expect(this.dispatchMessage).toBeVisible();
    await expect(this.backHomeButton).toBeVisible();
  }

  async verifyInformationPageVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-one.html$/);
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();
  }

  async verifyOverviewVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two.html$/);
    await expect(this.page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
  }

  async verifyError(message: string): Promise<void> {
    await expect(this.errorAlert).toContainText(message);
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  async getCheckoutItemNames(): Promise<string[]> {
    await expect(this.checkoutItemNames.first()).toBeVisible();
    return this.checkoutItemNames.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '')
    );
  }

  async getCheckoutItemPrices(): Promise<number[]> {
    await expect(this.checkoutItemPrices.first()).toBeVisible();
    const texts = await this.checkoutItemPrices.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '')
    );
    return texts.map(text => parsePrice(text));
  }

  async verifyCheckoutItems(names: string[]): Promise<void> {
    await expect(this.checkoutItems).toHaveCount(names.length);
    for (const name of names) {
      await expect(this.checkoutItems.filter({ hasText: name })).toBeVisible();
    }
  }
}

function parsePrice(text: string): number {
  const value = Number.parseFloat(text.replace('$', ''));
  if (Number.isNaN(value)) {
    throw new Error('Invalid checkout price: ' + text);
  }
  return value;
}

function parseMoneyLabel(text: string | null, label: string): number {
  if (text === null) {
    throw new Error(label + ' label is missing');
  }
  const match = text.match(/\$([0-9]+(?:\.[0-9]{2})?)/);
  if (match === null) {
    throw new Error('Invalid ' + label + ' label: ' + text);
  }
  return Number.parseFloat(match[1]);
}
