import { test, expect } from '../fixtures';

test.describe('Login Module - Positive Scenarios', () => {
  test('Successful login navigates to inventory page', async ({ loginPage, page }) => {
    await loginPage.verifyLoginFormVisible();
    await loginPage.verifyCredentialsDisplayed();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.usernameInput.fill('standard_user');
    await loginPage.passwordInput.fill('secret_sauce');
    await expect(loginPage.passwordInput).toHaveValue('secret_sauce');
    await loginPage.loginButton.click();

    await loginPage.verifyInventoryVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });
});
