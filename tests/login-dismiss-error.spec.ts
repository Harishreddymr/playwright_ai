import { test, expect } from '../fixtures';

test.describe('Login Module - Boundary and Field Behavior', () => {
  test('Dismiss error restores login form without navigation', async ({ loginPage, page }) => {
    await loginPage.loginButton.click();
    await loginPage.verifyError('Epic sadface: Username is required');

    await loginPage.dismissErrorButton.click();

    await expect(loginPage.errorAlert).toBeHidden();
    await loginPage.verifyLoginFormVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
