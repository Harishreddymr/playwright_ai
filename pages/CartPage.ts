import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.getByRole('button', { name: /^Cart/ });
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = this.cartItems.locator('.inventory_item_name');
    this.cartItemPrices = this.cartItems.locator('.inventory_item_price');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  private cartItem(name: string): Locator {
    return this.cartItems.filter({ hasText: name });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/cart.html$/);
  }

  async getCartProductNames(): Promise<string[]> {
    await expect(this.cartItemNames.first()).toBeVisible();
    return this.cartItemNames.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '')
    );
  }

  async getCartProductPrices(): Promise<number[]> {
    await expect(this.cartItemPrices.first()).toBeVisible();
    const texts = await this.cartItemPrices.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '')
    );
    return texts.map(text => parsePrice(text));
  }

  async removeProduct(name: string): Promise<void> {
    await this.cartItem(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async verifyCartContents(names: string[]): Promise<void> {
    await expect(this.cartItems).toHaveCount(names.length);
    for (const name of names) {
      await expect(this.cartItem(name)).toBeVisible();
    }
  }

  async verifyCartEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }
}

function parsePrice(text: string): number {
  const value = Number.parseFloat(text.replace('$', ''));
  if (Number.isNaN(value)) {
    throw new Error('Invalid cart price: ' + text);
  }
  return value;
}
