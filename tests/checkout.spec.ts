import { test, expect } from '../fixtures/saucedemo';
import data from '../test_data/saucedemo-data.json';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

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

test.describe('SauceDemo Checkout', { tag: ['@saucedemo', '@checkout'] }, () => {
  test('SD-CHECK-01 [P0] Checkout with valid customer details', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOverviewVisible();
  });

  test('SD-CHECK-02 [P1] Checkout with empty first name', { tag: ['@p1'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillLastName(data.checkout.valid.lastName);
    await checkoutPage.fillPostalCode(data.checkout.valid.postalCode);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.firstNameRequired);
  });

  test('SD-CHECK-03 [P1] Checkout with empty last name', { tag: ['@p1'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillFirstName(data.checkout.valid.firstName);
    await checkoutPage.fillPostalCode(data.checkout.valid.postalCode);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.lastNameRequired);
  });

  test('SD-CHECK-04 [P1] Checkout with empty postal code', { tag: ['@p1'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillFirstName(data.checkout.valid.firstName);
    await checkoutPage.fillLastName(data.checkout.valid.lastName);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.postalCodeRequired);
  });

  test('SD-CHECK-05 [P0] Verify validation error messages', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);

    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.firstNameRequired);

    await checkoutPage.fillFirstName(data.checkout.valid.firstName);
    await checkoutPage.fillPostalCode(data.checkout.valid.postalCode);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.lastNameRequired);

    await checkoutPage.fillLastName(data.checkout.valid.lastName);
    await checkoutPage.fillPostalCode('');
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyError(data.validationMessages.postalCodeRequired);
  });

  test('SD-CHECK-06 [P0] Verify selected products on checkout overview', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const products = data.products.standard.slice(0, 2);
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, products.map(product => product.name));
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOverviewVisible();
    await checkoutPage.verifyCheckoutItems(products.map(product => product.name));
  });

  test('SD-CHECK-07 [P0] Verify item subtotal', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.getSubtotal()).toBe(data.checkout.backpackExpected.subtotal);
  });

  test('SD-CHECK-08 [P0] Verify tax calculation', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.getTax()).toBe(data.checkout.backpackExpected.tax);
  });

  test('SD-CHECK-09 [P0] Verify final total', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    expect(await checkoutPage.getFinalTotal()).toBe(data.checkout.backpackExpected.total);
  });

  test('SD-CHECK-10 [P1] Cancel checkout', { tag: ['@p1'] }, async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.cancelCheckout();
    await expect(page).toHaveURL(/cart.html$/);
    await cartPage.verifyCartContents([product.name]);
  });

  test('SD-CHECK-11 [P0] Complete successful checkout', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();
    await expect(page).toHaveURL(/checkout-complete.html$/);
  });

  test('SD-CHECK-12 [P0] Verify order confirmation', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();
    await checkoutPage.verifyOrderConfirmation();
  });

  test('SD-CHECK-13 [P0] Verify application behaviour after completing an order', { tag: ['@p0'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const product = data.products.standard[0];
    await startCheckoutWithProducts(inventoryPage, cartPage, checkoutPage, [product.name]);
    await checkoutPage.fillCustomerDetails(
      data.checkout.valid.firstName,
      data.checkout.valid.lastName,
      data.checkout.valid.postalCode
    );
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();
    await checkoutPage.backHome();
    await inventoryPage.verifyInventoryVisible();
    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
  });
});
