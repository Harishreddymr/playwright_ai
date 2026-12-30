import { test, expect } from '../fixtures';

test.describe('Login Module - Required Field Validation', () => {
  test('Empty username with password shows username-required validation', async ({ loginPage, page }) => {
    await loginPage.passwordInput.fill('secret_sauce');
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Username is required');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
