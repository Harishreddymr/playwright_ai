import { test, expect } from '../fixtures';

test.describe('Login Module - Required Field Validation', () => {
  test('Both fields empty shows username-required validation', async ({ loginPage, page }) => {
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Username is required');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
