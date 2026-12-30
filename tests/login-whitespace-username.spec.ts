import { test, expect } from '../fixtures';

test.describe('Login Module - Boundary and Field Behavior', () => {
  test('Whitespace-only username is rejected', async ({ loginPage, page }) => {
    await loginPage.login('   ', 'secret_sauce');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Username and password do not match any user in this service');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
