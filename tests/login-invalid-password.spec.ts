import { test, expect } from '../fixtures';

test.describe('Login Module - Negative Scenarios', () => {
  test('Invalid password is rejected', async ({ loginPage, page }) => {
    await loginPage.login('standard_user', 'wrong_password');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Username and password do not match any user in this service');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
