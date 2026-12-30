import { test, expect } from '../fixtures/saucedemo';
import data from '../test_data/saucedemo-data.json';

test.describe('SauceDemo Product Functionality', { tag: ['@saucedemo', '@product'] }, () => {
  test('SD-PROD-01 [P0] Verify all products are displayed after successful login', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    await inventoryPage.verifyInventoryVisible();
    const names = await inventoryPage.getAllProductNames();
    expect(names).toHaveLength(data.products.standard.length);
    expect(names).toEqual(data.products.standard.map(product => product.name));
  });

  test('SD-PROD-02 [P1] Verify product names', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    expect(await inventoryPage.getAllProductNames()).toEqual(data.products.standard.map(product => product.name));
  });

  test('SD-PROD-03 [P1] Verify product prices', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    expect(await inventoryPage.getAllProductPrices()).toEqual(data.products.standard.map(product => product.price));
  });

  test('SD-PROD-04 [P2] Verify product descriptions', { tag: ['@p2'] }, async ({ inventoryPage }) => {
    expect(await inventoryPage.getAllProductDescriptions()).toEqual(data.products.standard.map(product => product.description));
  });

  test('SD-PROD-05 [P1] Verify product images', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    await inventoryPage.verifyProductImages(data.products.standard.map(product => product.imageAlt));
  });

  test('SD-PROD-06 [P0] Open individual product details', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.openProductDetails(product.name);
    await inventoryPage.verifyProductDetails(product.name, product.description, '$' + product.price.toFixed(2));
  });

  test('SD-PROD-07 [P1] Navigate back from product details', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    const product = data.products.standard[0];
    await inventoryPage.openProductDetails(product.name);
    await inventoryPage.backToProducts();
    await inventoryPage.verifyInventoryVisible();
  });

  test('SD-PROD-08 [P0] Sort products by price low to high', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const expected = [...data.products.standard].sort((a, b) => a.price - b.price).map(product => product.name);
    expect(await inventoryPage.getAllProductNames()).toEqual(expected);
  });

  test('SD-PROD-09 [P0] Sort products by price high to low', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const expected = [...data.products.standard].sort((a, b) => b.price - a.price).map(product => product.name);
    expect(await inventoryPage.getAllProductNames()).toEqual(expected);
  });

  test('SD-PROD-10 [P0] Sort products by name A to Z', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const expected = [...data.products.standard].sort((a, b) => a.name.localeCompare(b.name)).map(product => product.name);
    expect(await inventoryPage.getAllProductNames()).toEqual(expected);
  });

  test('SD-PROD-11 [P0] Sort products by name Z to A', { tag: ['@p0'] }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const expected = [...data.products.standard].sort((a, b) => b.name.localeCompare(a.name)).map(product => product.name);
    expect(await inventoryPage.getAllProductNames()).toEqual(expected);
  });

  test('SD-PROD-12 [P1] Verify product information after sorting', { tag: ['@p1'] }, async ({ inventoryPage }) => {
    for (const value of ['az', 'za', 'lohi', 'hilo'] as const) {
      await inventoryPage.sortBy(value);
      const names = await inventoryPage.getAllProductNames();
      for (const name of names) {
        const actual = await inventoryPage.getProductInfo(name);
        const expected = data.products.standard.find(product => product.name === name);
        expect(expected).toBeDefined();
        expect(actual).toEqual(expected);
      }
    }
  });
});
