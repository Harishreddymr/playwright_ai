import { test, expect } from '../fixtures/saucedemo';
import data from '../test_data/saucedemo-data.json';

test.describe('SauceDemo Shopping Cart', { tag: ['@saucedemo', '@cart'] }, () => {
  test('SD-CART-01 [P0] Add one product to the cart', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    await inventoryPage.verifyProductControl(product.name, 'Remove');
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
  });

  test('SD-CART-02 [P0] Add multiple products to the cart', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    const products = data.products.standard.slice(0, 2);
    for (const product of products) {
      await inventoryPage.addProduct(product.name);
    }
    expect(await inventoryPage.getCartBadgeCount()).toBe(2);
  });

  test('SD-CART-03 [P0] Verify cart badge count', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    const products = data.products.standard.slice(0, 2);
    await inventoryPage.addProduct(products[0].name);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
    await inventoryPage.addProduct(products[1].name);
    expect(await inventoryPage.getCartBadgeCount()).toBe(2);
    await inventoryPage.removeProduct(products[0].name);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
  });

  test('SD-CART-04 [P1] Remove a product from the inventory page', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    await inventoryPage.removeProduct(product.name);
    await inventoryPage.verifyProductControl(product.name, 'Add to cart');
    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
  });

  test('SD-CART-05 [P1] Remove a product from the cart page', { tag: ['@p1'] }, async ({ inventoryPage, cartPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    await cartPage.openCart();
    await cartPage.removeProduct(product.name);
    await cartPage.verifyCartEmpty();
  });

  test('SD-CART-06 [P0] Verify selected product names', { tag: ['@p0'] }, async ({ inventoryPage, cartPage }) => {
    const products = data.products.standard.slice(0, 2);
    for (const product of products) {
      await inventoryPage.addProduct(product.name);
    }
    await cartPage.openCart();
    await cartPage.verifyCartContents(products.map(product => product.name));
  });

  test('SD-CART-07 [P1] Verify product prices in the cart', { tag: ['@p1'] }, async ({ inventoryPage, cartPage }) => {
    const products = data.products.standard.slice(0, 2);
    for (const product of products) {
      await inventoryPage.addProduct(product.name);
    }
    await cartPage.openCart();
    expect(await cartPage.getCartProductPrices()).toEqual(products.map(product => product.price));
  });

  test('SD-CART-08 [P1] Verify cart contents after navigating back', { tag: ['@p1'] }, async ({ inventoryPage, cartPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    await cartPage.openCart();
    await cartPage.continueShopping();
    await cartPage.openCart();
    await cartPage.verifyCartContents([product.name]);
  });

  test('SD-CART-09 [P1] Verify cart contents after refreshing', { tag: ['@p1'] }, async ({ inventoryPage, cartPage, page }) => {
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    await cartPage.openCart();
    await page.reload();
    await cartPage.verifyCartContents([product.name]);
  });

  test('SD-CART-10 [P1] Add all available products to the cart', { tag: ['@p1'] }, async ({ inventoryPage, cartPage }) => {
    for (const product of data.products.standard) {
      await inventoryPage.addProduct(product.name);
    }
    expect(await inventoryPage.getCartBadgeCount()).toBe(data.products.standard.length);
    await cartPage.openCart();
    await cartPage.verifyCartContents(data.products.standard.map(product => product.name));
  });

  test('SD-CART-11 [P1] Add the same product through repeated navigation and verify cart state', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.addProduct(product.name);
    await inventoryPage.openProductDetails(product.name);
    await inventoryPage.backToProducts();
    await inventoryPage.verifyProductControl(product.name, 'Remove');
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
  });

  test.fixme('SD-CART-12 [P2] Verify cart behaviour when no products are selected', { tag: ['@p2'] }, async ({ cartPage, page }) => {
    // Known defect documented in the test plan: checkout opens for an empty cart.
    await cartPage.openCart();
    await cartPage.verifyCartEmpty();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/cart.html$/);
    await expect(page.getByText(/empty cart/i)).toBeVisible();
  });
});
