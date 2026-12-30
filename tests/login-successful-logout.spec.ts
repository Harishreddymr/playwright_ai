import { test, expect } from '../fixtures';

test.describe('Login Module - Positive Scenarios', () => {
  test('Successful login and logout returns to login page', async ({ loginPage, page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyInventoryVisible();

    await loginPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyLoginFormVisible();
    await expect(loginPage.loginForm).toBeVisible();
  });
});
