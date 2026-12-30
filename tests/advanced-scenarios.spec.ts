import { test, expect, getSauceDemoPassword } from '../fixtures/saucedemo';
import data from '../test_data/saucedemo-data.json';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

function getDynamicProducts(names: string[], prices: number[], count: number, descending: boolean): string[] {
  return names
    .map((name, index) => ({ name, price: prices[index] }))
    .sort((a, b) => descending ? b.price - a.price : a.price - b.price)
    .slice(0, count)
    .map(product => product.name);
}

async function startCheckoutWithProducts(
  inventoryPage: InventoryPage,
  cartPage: CartPage,
  checkoutPage: CheckoutPage,
  names: string[]
): Promise<void> {
  for (const name of names) {
    await inventoryPage.addProduct(name);
  }
  await cartPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.verifyInformationPageVisible();
}


test.describe('SauceDemo Negative Scenarios', { tag: ['@saucedemo', '@negative'] }, () => {

  // SD-NEG-01: Access inventory without authentication
  test('SD-NEG-01 [P0] Access inventory without authentication', { tag: ['@p0'] }, async ({ loginPage, page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/\/(?:\?.*)?$/);
    await loginPage.verifyLoginFormVisible();
  });

  // SD-NEG-02: Access cart without authentication
  test('SD-NEG-02 [P0] Access cart without authentication', { tag: ['@p0'] }, async ({ loginPage, page }) => {
    await page.goto('/cart.html');

    await expect(page).toHaveURL(/\/(?:\?.*)?$/);
    await loginPage.verifyLoginFormVisible();

    await loginPage.verifyError(
      "Epic sadface: You can only access '/cart.html' when you are logged in."
    );
  });

  // SD-NEG-03: Access checkout without authentication
  test('SD-NEG-03 [P0] Access checkout without authentication', { tag: ['@p0'] }, async ({ loginPage, page }) => {
    await page.goto('/checkout-step-one.html');

    await expect(page).toHaveURL(/\/(?:\?.*)?$/);
    await loginPage.verifyLoginFormVisible();

    await loginPage.verifyError(
      "Epic sadface: You can only access '/checkout-step-one.html' when you are logged in."
    );
  });

  // Keep your remaining existing negative tests below this point.



  test('SD-NEG-04 [P0] Attempt checkout with incomplete details', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.firstNameRequired);
  });

  test.fixme('SD-NEG-05 [P0] Attempt to continue with an empty cart', { tag: ['@p0'] }, async ({ cartPage, page }) => {
    // Known defect documented in the test plan: checkout opens for an empty cart.
    await cartPage.openCart();
    await cartPage.verifyCartEmpty();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/cart.html$/);
    await expect(page.getByText(/empty cart/i)).toBeVisible();
  });

  test('SD-NEG-06 [P1] Verify invalid application states', { tag: ['@p1'] }, async ({ loginPage, page }) => {
    await page.goto('https://www.saucedemo.com/cart.html');
    await expect(page).toHaveURL(new RegExp('/$'));
    await loginPage.login(data.users.standard.username, getSauceDemoPassword());

    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.firstNameRequired);
  });

  test('SD-NEG-07 [P0] Verify error handling for unsupported user accounts', { tag: ['@p0'] }, async ({ loginPage, page }) => {
    await loginPage.login(data.users.invalid.username, getSauceDemoPassword());
    await expect(page).toHaveURL(new RegExp('/$'));
    await loginPage.verifyError(data.validationMessages.invalidCredentials);
  });
});

test.describe('SauceDemo Advanced Scenarios', { tag: ['@saucedemo', '@advanced'] }, () => {
  test('SD-ADV-01 [P1] Add the two most expensive products dynamically', { tag: ['@p1'] }, async ({ inventoryPage, cartPage }) => {
    const names = await inventoryPage.getAllProductNames();
    const prices = await inventoryPage.getAllProductPrices();
    const selected = getDynamicProducts(names, prices, 2, true);
    for (const name of selected) {
      await inventoryPage.addProduct(name);
    }
    await cartPage.openCart();
    await cartPage.verifyCartContents(selected);
  });

  test('SD-ADV-02 [P1] Add the two cheapest products dynamically', { tag: ['@p1'] }, async ({ inventoryPage, cartPage }) => {
    const names = await inventoryPage.getAllProductNames();
    const prices = await inventoryPage.getAllProductPrices();
    const selected = getDynamicProducts(names, prices, 2, false);
    for (const name of selected) {
      await inventoryPage.addProduct(name);
    }
    await cartPage.openCart();
    await cartPage.verifyCartContents(selected);
  });

  test('SD-ADV-03 [P1] Calculate cart subtotal dynamically', { tag: ['@p1'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const names = await inventoryPage.getAllProductNames();
    const prices = await inventoryPage.getAllProductPrices();
    const selected = getDynamicProducts(names, prices, 2, false);
    for (const name of selected) {
      await inventoryPage.addProduct(name);
    }
    await cartPage.openCart();
    const cartPrices = await cartPage.getCartProductPrices();
    const expectedSubtotal = cartPrices.reduce((sum, price) => sum + price, 0);
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.getSubtotal()).toBe(expectedSubtotal);
  });

  test('SD-ADV-04 [P1] Verify all product prices are positive numbers', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    const prices = await inventoryPage.getAllProductPrices();
    expect(prices).toHaveLength(data.products.standard.length);
    for (const price of prices) {
      expect(Number.isFinite(price)).toBe(true);
      expect(price).toBeGreaterThan(0);
    }
  });

  test('SD-ADV-05 [P0] Verify sorting functionality using actual UI values', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    const names = await inventoryPage.getAllProductNames();
    const prices = await inventoryPage.getAllProductPrices();
    const pairs = names.map((name, index) => ({ name, price: prices[index] }));

    for (const value of ['az', 'za', 'lohi', 'hilo'] as const) {
      await inventoryPage.sortBy(value);
      const expected = [...pairs].sort((a, b) => {
        if (value === 'az') return a.name.localeCompare(b.name);
        if (value === 'za') return b.name.localeCompare(a.name);
        if (value === 'lohi') return a.price - b.price;
        return b.price - a.price;
      }).map(product => product.name);
      expect(await inventoryPage.getAllProductNames()).toEqual(expected);
    }
  });

  test('SD-ADV-06 [P1] Verify browser back and forward navigation', { tag: ['@p1'] }, async ({ inventoryPage, page }) => {
    const product = data.products.standard[0];
    await inventoryPage.openProductDetails(product.name);
    await expect(page).toHaveURL(/inventory-item.html/);
    await page.goBack();
    await expect(page).toHaveURL(/inventory.html$/);
    await page.goForward();
    await expect(page).toHaveURL(/inventory-item.html/);
  });

  test.fixme('SD-ADV-07 [P1] Verify Reset App State functionality', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    // Known defect documented in the test plan: Reset App State leaves Backpack selected.
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
    await inventoryPage.resetAppState();
    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
    await inventoryPage.verifyProductControl(product.name, 'Add to cart');
  });

  test('SD-ADV-08 [P0] Test supported SauceDemo user types', { tag: ['@p0'] }, async ({ loginPage }) => {
    const usernames = [
      data.users.standard.username,
      data.users.problem.username,
      data.users.performance.username,
      data.users.error.username,
      data.users.visual.username
    ];

    for (const username of usernames) {
      await loginPage.login(username, getSauceDemoPassword());
      await loginPage.verifyInventoryVisible();
      await loginPage.logout();
    }
  });

  test.fixme('SD-ADV-09 [P2] Verify application behaviour for problem_user', { tag: ['@p2'] }, async ({ loginPage }) => {
    // Known defect documented in the test plan: problem_user ignores low-to-high sorting.
    await loginPage.login(data.users.problem.username, getSauceDemoPassword());
    await loginPage.verifyInventoryVisible();
    const inventoryPage = new InventoryPage(loginPage.page);
    await inventoryPage.sortBy('lohi');
    const expected = [...data.products.standard].sort((a, b) => a.price - b.price).map(product => product.name);
    expect(await inventoryPage.getAllProductNames()).toEqual(expected);
  });

  test('SD-ADV-10 [P2] Verify application behaviour for performance_glitch_user', { tag: ['@p2'] }, async ({ loginPage }) => {
    await loginPage.login(data.users.performance.username, getSauceDemoPassword());
    await loginPage.verifyInventoryVisible();
  });
});
