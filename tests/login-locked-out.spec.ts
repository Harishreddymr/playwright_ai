import { test, expect } from '../fixtures';

test.describe('Login Module - Negative Scenarios', () => {
  test('Locked-out account is rejected', async ({ loginPage, page }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.verifyError('Epic sadface: Sorry, this user has been locked out.');
    await expect(loginPage.loginForm).toBeVisible();
  });
});
