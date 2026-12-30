import { test, expect } from '../fixtures';

test.describe('Login Module - Negative Scenarios', () => {
  test('Unauthenticated direct navigation is blocked', async ({ loginPage, page }) => {
    await loginPage.navigateToInventory();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyLoginFormVisible();
    await loginPage.verifyError("Epic sadface: You can only access '/inventory.html' when you are logged in.");
  });
});
