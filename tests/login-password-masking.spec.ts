import { test, expect } from '../fixtures';

test.describe('Login Module - Boundary and Field Behavior', () => {
  test('Password field masks entered characters', async ({ loginPage }) => {
    await loginPage.verifyLoginFormVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.passwordInput.fill('secret_sauce');

    await expect(loginPage.passwordInput).toHaveValue('secret_sauce');
  });
});
