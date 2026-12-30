import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;
  readonly dismissErrorButton: Locator;
  readonly openMenuButton: Locator;
  readonly logoutButton: Locator;
  readonly productsHeading: Locator;
  readonly inventoryItems: Locator;
  readonly loginForm: Locator;
  readonly acceptedUsernamesHeading: Locator;
  readonly passwordForAllUsersHeading: Locator;
  readonly sharedPasswordText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorAlert = page.getByRole('alert');
    this.dismissErrorButton = page.getByRole('button', { name: 'Dismiss error' });
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.productsHeading = page.getByText('Products', { exact: true });
    this.inventoryItems = page.locator('.inventory_item');
    this.loginForm = page.getByRole('form', { name: 'Login' });
    this.acceptedUsernamesHeading = page.getByRole('heading', { name: 'Accepted usernames are:' });
    this.passwordForAllUsersHeading = page.getByRole('heading', { name: 'Password for all users:' });
    this.sharedPasswordText = page.getByText('secret_sauce');
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async navigateToInventory() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout() {
    await this.openMenuButton.click();
    await expect(this.logoutButton).toBeVisible();
    await this.logoutButton.click();
  }

  async verifyLoginFormVisible() {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async verifyCredentialsDisplayed() {
    await expect(this.acceptedUsernamesHeading).toBeVisible();
    await expect(this.passwordForAllUsersHeading).toBeVisible();
    await expect(this.sharedPasswordText).toBeVisible();
  }

  async verifyInventoryVisible() {
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(this.productsHeading).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
    await expect(this.loginForm).toBeHidden();
  }

  async verifyError(message: string) {
    await expect(this.errorAlert).toContainText(message);
  }
}
