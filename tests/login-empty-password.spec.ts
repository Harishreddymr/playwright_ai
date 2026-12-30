import { test, expect } from '../fixtures';

test.describe('Login Module - Required Field Validation', () => {
  test('Empty password with username shows password-required validation', async ({ loginPage, page }) => {
    await loginPage.usernameInput.fill('standard_user');
    await loginPage.loginButton.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Password is required');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
