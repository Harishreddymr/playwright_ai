import { test, expect } from '../fixtures';

test.describe('Login Module - Negative Scenarios', () => {
  test('Invalid username is rejected', async ({ loginPage, page }) => {
    await loginPage.login('invalid_username', 'secret_sauce');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Username and password do not match any user in this service');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
