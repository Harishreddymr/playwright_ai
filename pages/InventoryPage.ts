import { Page, Locator, expect } from '@playwright/test';

type SortOption = 'az' | 'za' | 'lohi' | 'hilo';
type ProductControl = 'Add to cart' | 'Remove';

export class InventoryPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productDescriptions: Locator;
  readonly productImages: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly productsHeading: Locator;
  readonly menuButton: Locator;
  readonly resetAppStateButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.productDescriptions = page.locator('.inventory_item_desc');
    this.productImages = page.locator('.inventory_item_img img');
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.cartLink = page.getByRole('button', { name: /^Cart/ });
    this.productsHeading = page.getByText('Products', { exact: true });
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.resetAppStateButton = page.getByRole('button', { name: 'Reset App State' });
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
  }

  private productCard(name: string): Locator {
    return this.productCards.filter({ hasText: name });
  }

  async getAllProductNames(): Promise<string[]> {
    await expect(this.productNames.first()).toBeVisible();
    return this.productNames.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '') 
    );
  }

  async getAllProductPrices(): Promise<number[]> {
    await expect(this.productPrices.first()).toBeVisible();
    const texts = await this.productPrices.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '')
    );
    return texts.map(text => parsePrice(text));
  }

  async getAllProductDescriptions(): Promise<string[]> {
    await expect(this.productDescriptions.first()).toBeVisible();
    return this.productDescriptions.evaluateAll(elements =>
      elements.map(element => element.textContent?.trim() ?? '')
    );
  }

  async getAllProductImageNames(): Promise<string[]> {
    const images = await this.productImages.all();
    const names = await Promise.all(images.map(image => image.getAttribute('alt')));
    return names.map(name => name ?? '');
  }

  async getProductInfo(name: string): Promise<{ name: string; price: number; description: string; imageAlt: string }> {
    const card = this.productCard(name);
    const nameText = await card.locator('.inventory_item_name').textContent();
    const priceText = await card.locator('.inventory_item_price').textContent();
    const descriptionText = await card.locator('.inventory_item_desc').textContent();
    const imageAlt = await card.getByRole('img').getAttribute('alt');

    if (nameText === null || priceText === null || descriptionText === null || imageAlt === null) {
      throw new Error('Product information is incomplete for ' + name);
    }

    return {
      name: nameText.trim(),
      price: parsePrice(priceText),
      description: descriptionText.trim(),
      imageAlt
    };
  }

  async openProductDetails(name: string): Promise<void> {
    await this.productCard(name).locator('.inventory_item_name').click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }

  async verifyProductDetails(name: string, description: string, price: string): Promise<void> {
    await expect(this.page).toHaveURL(/inventory-item.html/);
    await expect(this.page.getByRole('img', { name })).toBeVisible();
    await expect(this.page.getByText(name, { exact: true })).toBeVisible();
    await expect(this.page.getByText(description, { exact: true })).toBeVisible();
    await expect(this.page.getByText(price, { exact: true })).toBeVisible();
  }

  async sortBy(value: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(value);
    await expect(this.sortDropdown).toHaveValue(value);
  }

  async addProduct(name: string): Promise<void> {
    await this.productCard(name)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async removeProduct(name: string): Promise<void> {
    await this.productCard(name)
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async verifyProductControl(name: string, controlName: ProductControl): Promise<void> {
    await expect(this.productCard(name).getByRole('button', { name: controlName })).toBeVisible();
  }

  async verifyProductVisible(name: string): Promise<void> {
    await expect(this.productCard(name)).toBeVisible();
  }

  async verifyProductImages(expectedNames: string[]): Promise<void> {
    await expect(this.productImages).toHaveCount(expectedNames.length);
    for (const name of expectedNames) {
      await expect(this.page.getByRole('img', { name })).toBeVisible();
    }
  }

  async getCartBadgeCount(): Promise<number> {
    const text = await this.cartLink.textContent();
    if (text === null) {
      throw new Error('Cart badge text is missing');
    }
    const count = text.match(/\d+/);
    return count === null ? 0 : Number.parseInt(count[0], 10);
  }

  async verifyInventoryVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory.html$/);
    await expect(this.productsHeading).toBeVisible();
  }

  async resetAppState(): Promise<void> {
    await this.menuButton.click();
    await this.resetAppStateButton.click();
  }
}

function parsePrice(text: string): number {
  const value = Number.parseFloat(text.replace('$', ''));
  if (Number.isNaN(value)) {
    throw new Error('Invalid product price: ' + text);
  }
  return value;
}
