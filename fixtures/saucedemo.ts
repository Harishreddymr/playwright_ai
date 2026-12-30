import { test as base, expect } from './index';
import data from '../test_data/saucedemo-data.json';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type SauceDemoFixtures = {
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export function getSauceDemoPassword(): string {
  const password = process.env.SAUCEDEMO_PASSWORD;
  if (!password) {
    throw new Error('SAUCEDEMO_PASSWORD is required');
  }
  return password;
}

export const test = base.extend<SauceDemoFixtures>({
  inventoryPage: async ({ loginPage }, use) => {
    await loginPage.login(data.users.standard.username, getSauceDemoPassword());
    await expect(loginPage.page).toHaveURL(/inventory.html$/);
    await use(new InventoryPage(loginPage.page));
  },
  cartPage: async ({ inventoryPage }, use) => {
    await use(new CartPage(inventoryPage.page));
  },
  checkoutPage: async ({ cartPage }, use) => {
    await use(new CheckoutPage(cartPage.page));
  }
});

export { expect };
