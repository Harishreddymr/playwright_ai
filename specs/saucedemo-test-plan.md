# SauceDemo Additional Test Plan

## Application Overview

Additional SauceDemo test plan only; login and logout scenarios are intentionally excluded. Framework reviewed: Playwright config uses BASE_URL from .env, fixtures reuse TodoPage and LoginPage, login POM locators are role/label based, test_data is empty, and no product/cart/checkout POM currently exists. Live UI observations: standard inventory has six products; sort values az, za, lohi, hilo are available; cart and checkout pages are accessible; checkout fields are First Name, Last Name, Zip/Postal Code; checkout validation messages are exact; valid Backpack checkout showed Item total $29.99, Tax $2.40, Total $32.39. Observed defects/risks: problem_user lohi selection did not change Name A to Z order; Reset App State cleared cart badge but Backpack remained Remove; empty-cart Checkout opened checkout information; visual_user showed altered prices and layout. Reusable flows/dependencies: existing login fixture supplies authenticated preconditions; product tests feed cart tests; cart tests feed checkout tests; reset-state tests require a cart mutation; direct-route negative tests require a fresh unauthenticated context. Missing information: tax rule is not documented; error_user/visual_user behavior beyond live login needs confirmation; test_data folder is empty; no product/cart/checkout POM exists. Positive scenarios: 40. Negative scenarios: 14. High-priority scenarios (P0/P1): 50. Priority totals: P0=27, P1=23, P2=4.

## Test Scenarios

### 1. MODULE 1 - PRODUCT FUNCTIONALITY

**Seed:** `tests/seed.spec.ts`

#### 1.1. SD-PROD-01 [Positive | P0] Verify all products are displayed after successful login

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh browser context and existing authenticated login flow. Test data: standard_user / secret_sauce.
    - expect: The inventory page loads.
    - expect: Exactly six product cards are visible.
    - expect: No product card is missing.
  2. Open the inventory page and count visible product cards.
    - expect: The six expected products are displayed.

#### 1.2. SD-PROD-02 [Positive | P1] Verify product names

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: expected names from live UI.
    - expect: The inventory page is visible.
  2. Read the displayed product-name text.
    - expect: Names are Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, and Test.allTheThings() T-Shirt (Red).

#### 1.3. SD-PROD-03 [Positive | P1] Verify product prices

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: expected prices from live UI.
    - expect: The inventory page is visible.
  2. Read each product price.
    - expect: Backpack is $29.99, Bike Light $9.99, Bolt T-Shirt $15.99, Fleece Jacket $49.99, Onesie $7.99, and Red T-Shirt $15.99.

#### 1.4. SD-PROD-04 [Positive | P2] Verify product descriptions

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: exact descriptions observed in the live UI.
    - expect: The inventory page is visible.
  2. Read each product description.
    - expect: Each description matches the associated product and contains the exact live UI text.

#### 1.5. SD-PROD-05 [Positive | P1] Verify product images

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: six product image alt labels.
    - expect: The inventory page is visible.
  2. Verify each product image is rendered and has the correct accessible name.
    - expect: All six images are visible and their accessible names match their product names.

#### 1.6. SD-PROD-06 [Positive | P0] Open individual product details

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: Sauce Labs Backpack.
    - expect: Inventory page is visible.
  2. Open Sauce Labs Backpack details.
    - expect: The URL contains inventory-item.html?id=4.
    - expect: The details page shows the Backpack name, description, $29.99 price, image, and Add to cart button.

#### 1.7. SD-PROD-07 [Positive | P1] Navigate back from product details

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a product details page open.
    - expect: Product details are visible.
  2. Click Back to products.
    - expect: The browser returns to inventory.html.
    - expect: The full product list is visible.
    - expect: The selected product remains identifiable.

#### 1.8. SD-PROD-08 [Positive | P0] Sort products by price low to high

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: sort value lohi.
    - expect: Inventory page is visible with Name A to Z selected.
  2. Select Price (low to high).
    - expect: The UI displays low-to-high order: Onesie $7.99, Bike Light $9.99, Bolt T-Shirt $15.99, Red T-Shirt $15.99, Backpack $29.99, Fleece Jacket $49.99.

#### 1.9. SD-PROD-09 [Positive | P0] Sort products by price high to low

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: sort value hilo.
    - expect: Inventory page is visible.
  2. Select Price (high to low).
    - expect: The UI displays high-to-low order: Fleece Jacket $49.99, Backpack $29.99, Bolt T-Shirt $15.99, Red T-Shirt $15.99, Bike Light $9.99, Onesie $7.99.

#### 1.10. SD-PROD-10 [Positive | P0] Sort products by name A to Z

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: sort value az.
    - expect: Inventory page is visible.
  2. Select Name (A to Z).
    - expect: The UI displays Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, and Red T-Shirt in ascending name order.

#### 1.11. SD-PROD-11 [Positive | P0] Sort products by name Z to A

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: sort value za.
    - expect: Inventory page is visible.
  2. Select Name (Z to A).
    - expect: The UI displays Red T-Shirt, Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, and Backpack in descending name order.

#### 1.12. SD-PROD-12 [Positive | P1] Verify product information after sorting

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: all six product names, prices, descriptions, and images.
    - expect: Inventory page is visible.
  2. Apply each sort option and verify name, price, description, and image remain associated.
    - expect: Every product retains the correct information after sorting.
    - expect: No product data is mixed between cards.

### 2. MODULE 2 - SHOPPING CART

**Seed:** `tests/seed.spec.ts`

#### 2.1. SD-CART-01 [Positive | P0] Add one product to the cart

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: Sauce Labs Backpack.
    - expect: Inventory page is visible.
  2. Click Add to cart for Backpack.
    - expect: The button changes to Remove.
    - expect: The cart badge becomes 1.
    - expect: The product remains in inventory.

#### 2.2. SD-CART-02 [Positive | P0] Add multiple products to the cart

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: Backpack and Bike Light.
    - expect: Inventory page is visible.
  2. Add Backpack and Bike Light.
    - expect: Both buttons change to Remove.
    - expect: The cart badge becomes 2.

#### 2.3. SD-CART-03 [Positive | P0] Verify cart badge count

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: selected products with known count.
    - expect: Cart badge is initially empty.
  2. Add products one at a time and observe the badge.
    - expect: The badge count increments exactly with the number of distinct selected products.
    - expect: Removing a product decrements the count.

#### 2.4. SD-CART-04 [Positive | P1] Remove a product from the inventory page

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with Backpack selected.
    - expect: Backpack button is Remove and badge is 1.
  2. Click Remove on Backpack.
    - expect: Backpack button returns to Add to cart.
    - expect: Cart badge becomes empty.
    - expect: Cart contents no longer include Backpack.

#### 2.5. SD-CART-05 [Positive | P1] Remove a product from the cart page

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with Backpack in cart.
    - expect: Cart page shows Backpack and badge 1.
  2. Click Remove on the cart page.
    - expect: Backpack disappears.
    - expect: Cart badge becomes empty.
    - expect: Cart page remains usable.

#### 2.6. SD-CART-06 [Positive | P0] Verify selected product names

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with Backpack and Bike Light selected.
    - expect: Inventory page is visible.
  2. Open the cart page.
    - expect: Cart contains exactly Backpack and Bike Light.
    - expect: No unselected product is present.

#### 2.7. SD-CART-07 [Positive | P1] Verify product prices in the cart

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with Backpack and Bike Light selected.
    - expect: Inventory page is visible.
  2. Open the cart page and read item prices.
    - expect: Backpack shows $29.99 and Bike Light shows $9.99.
    - expect: No price is altered.

#### 2.8. SD-CART-08 [Positive | P1] Verify cart contents after navigating back

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a selected product.
    - expect: Cart page contains the selected product.
  2. Click Continue Shopping, navigate back, and return to cart.
    - expect: The selected product remains in the cart.
    - expect: The badge count remains unchanged.

#### 2.9. SD-CART-09 [Positive | P1] Verify cart contents after refreshing

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a selected product.
    - expect: Cart page contains the selected product.
  2. Refresh the cart page.
    - expect: The selected product remains in the cart.
    - expect: The badge count remains unchanged.
    - expect: No duplicate item appears.

#### 2.10. SD-CART-10 [Positive | P1] Add all available products to the cart

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: all six products.
    - expect: Inventory page is visible.
  2. Add all six products.
    - expect: Cart badge shows 6.
    - expect: All six products appear in the cart exactly once.

#### 2.11. SD-CART-11 [Positive | P1] Add the same product through repeated navigation and verify cart state

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: Sauce Labs Backpack.
    - expect: Inventory page is visible.
  2. Add Backpack, open details, return to inventory, and attempt to add Backpack again.
    - expect: Backpack is not duplicated.
    - expect: The cart badge remains 1.
    - expect: The inventory control remains Remove.

#### 2.12. SD-CART-12 [Negative | P2] Verify cart behaviour when no products are selected

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh authenticated standard_user session with no cart mutations.
    - expect: Cart badge is empty.
  2. Open the cart page.
    - expect: No product rows are shown.
    - expect: Continue Shopping and Checkout controls are visible.
    - expect: The business-standard expectation is that Checkout is blocked or clearly prevented when the cart is empty.
  3. Observe actual application behavior.
    - expect: Current live behavior: Checkout opens checkout information with an empty cart.
    - expect: This is recorded as an invalid-state defect requiring product-owner confirmation.

### 3. MODULE 3 - CHECKOUT

**Seed:** `tests/seed.spec.ts`

#### 3.1. SD-CHECK-01 [Positive | P0] Checkout with valid customer details

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with Backpack in cart. Test data: First Name John, Last Name Doe, Postal Code 12345.
    - expect: Cart page is visible.
  2. Start checkout and enter valid customer details.
    - expect: The checkout information page accepts the values.
    - expect: Continue proceeds to Checkout: Overview.

#### 3.2. SD-CHECK-02 [Negative | P1] Checkout with empty first name

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item. Test data: empty first name, Doe, 12345.
    - expect: Checkout information page is visible.
  2. Submit the incomplete details.
    - expect: The page remains on checkout-step-one.html.
    - expect: An alert displays Error: First Name is required.
    - expect: No overview page is shown.

#### 3.3. SD-CHECK-03 [Negative | P1] Checkout with empty last name

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item. Test data: John, empty last name, 12345.
    - expect: Checkout information page is visible.
  2. Submit the incomplete details.
    - expect: The page remains on checkout-step-one.html.
    - expect: An alert displays Error: Last Name is required.
    - expect: No overview page is shown.

#### 3.4. SD-CHECK-04 [Negative | P1] Checkout with empty postal code

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item. Test data: John, Doe, empty postal code.
    - expect: Checkout information page is visible.
  2. Submit the incomplete details.
    - expect: The page remains on checkout-step-one.html.
    - expect: An alert displays Error: Postal Code is required.
    - expect: No overview page is shown.

#### 3.5. SD-CHECK-05 [Negative | P0] Verify validation error messages

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item.
    - expect: Checkout information page is visible.
  2. Submit empty details, then each incomplete field combination.
    - expect: First-name error is Error: First Name is required.
    - expect: Last-name error is Error: Last Name is required.
    - expect: Postal-code error is Error: Postal Code is required.
    - expect: Each error is dismissible and does not advance checkout.

#### 3.6. SD-CHECK-06 [Positive | P0] Verify selected products on checkout overview

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with known cart products.
    - expect: Checkout information is complete.
  2. Continue to checkout overview.
    - expect: Overview contains exactly the selected products.
    - expect: Names, quantities, descriptions, and prices match the cart.

#### 3.7. SD-CHECK-07 [Positive | P0] Verify item subtotal

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with known cart products.
    - expect: Checkout overview is visible.
  2. Sum the displayed item prices and compare with Item total.
    - expect: Item total equals the sum of selected item prices.
    - expect: For Backpack only, Item total is $29.99.

#### 3.8. SD-CHECK-08 [Positive | P0] Verify tax calculation

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with known cart products.
    - expect: Checkout overview is visible.
  2. Calculate the tax from the displayed item subtotal and compare with Tax.
    - expect: Tax matches the application tax rule.
    - expect: For Backpack only, live UI showed Tax: $2.40.
    - expect: The business tax rule is missing from documentation and requires confirmation.

#### 3.9. SD-CHECK-09 [Positive | P0] Verify final total

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with known cart products.
    - expect: Checkout overview is visible.
  2. Add Item total and Tax and compare with Total.
    - expect: Total equals item subtotal plus tax.
    - expect: For Backpack only, live UI showed Total: $32.39.

#### 3.10. SD-CHECK-10 [Positive | P1] Cancel checkout

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item.
    - expect: Checkout information page is visible.
  2. Click Cancel.
    - expect: The user returns to the cart page.
    - expect: Cart contents remain unchanged.
    - expect: No order is created.

#### 3.11. SD-CHECK-11 [Positive | P0] Complete successful checkout

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item and valid customer details.
    - expect: Checkout overview is visible.
  2. Click Finish.
    - expect: The browser navigates to checkout-complete.html.
    - expect: The checkout is completed successfully.

#### 3.12. SD-CHECK-12 [Positive | P0] Verify order confirmation

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Successful checkout completed.
    - expect: Checkout complete page is visible.
  2. Verify confirmation content.
    - expect: Heading Thank you for your order! is visible.
    - expect: Dispatch message is visible.
    - expect: Back Home and Generate PDF order controls are visible.

#### 3.13. SD-CHECK-13 [Positive | P0] Verify application behaviour after completing an order

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Successful checkout completed.
    - expect: Cart badge is empty on checkout-complete.html.
  2. Click Back Home and inspect the inventory.
    - expect: The browser returns to inventory.html.
    - expect: Cart badge is empty.
    - expect: Products are available for a new transaction.
    - expect: No previous order items remain selected.

### 4. MODULE 4 - NEGATIVE SCENARIOS

**Seed:** `tests/seed.spec.ts`

#### 4.1. SD-NEG-01 [Negative | P0] Access inventory without authentication

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated browser context. Test data: direct URL /inventory.html.
    - expect: No authenticated session exists.
  2. Navigate directly to inventory.html.
    - expect: The browser redirects to the login page.
    - expect: An authentication error is shown.
    - expect: Inventory content is not accessible.

#### 4.2. SD-NEG-02 [Negative | P0] Access cart without authentication

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated browser context. Test data: direct URL /cart.html.
    - expect: No authenticated session exists.
  2. Navigate directly to cart.html.
    - expect: The browser redirects to the login page.
    - expect: The exact live message is Epic sadface: You can only access '/cart.html' when you are logged in.
    - expect: Cart content is not accessible.

#### 4.3. SD-NEG-03 [Negative | P0] Access checkout without authentication

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated browser context. Test data: direct URL /checkout-step-one.html.
    - expect: No authenticated session exists.
  2. Navigate directly to checkout-step-one.html.
    - expect: The browser redirects to the login page.
    - expect: The exact live message is Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.
    - expect: Checkout fields are not accessible.

#### 4.4. SD-NEG-04 [Negative | P0] Attempt checkout with incomplete details

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a cart item.
    - expect: Checkout information page is visible.
  2. Submit each incomplete field combination.
    - expect: Checkout does not advance.
    - expect: The appropriate required-field error is shown.
    - expect: No overview or confirmation page is produced.

#### 4.5. SD-NEG-05 [Negative | P0] Attempt to continue with an empty cart

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with no selected products.
    - expect: Cart page has no product rows and badge is empty.
  2. Click Checkout and then Continue with valid details.
    - expect: Business-standard expected result: checkout is blocked with a clear empty-cart error.
    - expect: Actual live behavior: Checkout opens checkout information, so this scenario records an invalid-state defect.

#### 4.6. SD-NEG-06 [Negative | P1] Verify invalid application states

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh browser context and known invalid state inputs.
    - expect: Application starts from a clean state.
  2. Exercise direct protected-route access, empty-cart checkout, and incomplete checkout.
    - expect: Each invalid state is handled consistently.
    - expect: No protected page is shown without authentication.
    - expect: No order is created from incomplete or empty-cart input.

#### 4.7. SD-NEG-07 [Negative | P0] Verify error handling for unsupported user accounts

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh browser context. Test data: invalid_username / secret_sauce from existing login test plan.
    - expect: Login page is visible.
  2. Submit the unsupported account.
    - expect: Login remains on the login page.
    - expect: An appropriate invalid-credentials error is shown.
    - expect: Inventory, cart, and checkout are not accessible.

### 5. MODULE 5 - ADVANCED SCENARIOS

**Seed:** `tests/seed.spec.ts`

#### 5.1. SD-ADV-01 [Positive | P1] Add the two most expensive products dynamically

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: dynamic product-price values from UI.
    - expect: Inventory page is visible.
  2. Read all prices, identify the two highest values, and add those products.
    - expect: The two dynamically identified products are added.
    - expect: Cart badge shows 2.
    - expect: Cart contains exactly those two products.

#### 5.2. SD-ADV-02 [Positive | P1] Add the two cheapest products dynamically

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session. Test data: dynamic product-price values from UI.
    - expect: Inventory page is visible.
  2. Read all prices, identify the two lowest values, and add those products.
    - expect: The two dynamically identified products are added.
    - expect: Cart badge shows 2.
    - expect: Cart contains exactly those two products.

#### 5.3. SD-ADV-03 [Positive | P1] Calculate cart subtotal dynamically

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with multiple selected products.
    - expect: Cart page is visible.
  2. Read displayed prices and calculate a subtotal.
    - expect: The calculated subtotal matches the checkout Item total.
    - expect: No fixed test-data price is used for the calculation.

#### 5.4. SD-ADV-04 [Positive | P1] Verify all product prices are positive numbers

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session.
    - expect: Inventory page is visible.
  2. Parse every displayed price.
    - expect: Every price is a valid positive numeric value.
    - expect: No missing, negative, non-numeric, or malformed price is present.

#### 5.5. SD-ADV-05 [Positive | P0] Verify sorting functionality using actual UI values

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session.
    - expect: Inventory page is visible.
  2. Read live names and prices, apply each sort option, and compare actual UI order with calculated order.
    - expect: az, za, lohi, and hilo results match the dynamically calculated order.
    - expect: No hardcoded order is used.

#### 5.6. SD-ADV-06 [Positive | P1] Verify browser back and forward navigation

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session.
    - expect: Inventory page is visible.
  2. Open a product details page, use browser back, then browser forward.
    - expect: Back returns to inventory.
    - expect: Forward returns to the same product details page.
    - expect: The selected product and URL are preserved.

#### 5.7. SD-ADV-07 [Positive | P1] Verify Reset App State functionality

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Authenticated standard_user session with a product in cart.
    - expect: Cart badge shows 1 and product control is Remove.
  2. Open menu and click Reset App State.
    - expect: Business-standard expected result: cart badge becomes empty and all product controls return to Add to cart.
    - expect: Actual live behavior: badge became empty but Backpack remained Remove; this is recorded as a defect.

#### 5.8. SD-ADV-08 [Positive | P0] Test supported SauceDemo user types

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh browser context for each account. Test data: standard_user, problem_user, performance_glitch_user, error_user, visual_user with secret_sauce.
    - expect: Login page displays accepted usernames and shared password.
  2. Log in with each supported account and verify inventory access.
    - expect: Each supported account reaches inventory.
    - expect: Account-specific behavior is recorded without changing expected application behavior.
    - expect: visual_user live behavior showed altered prices/layout; error_user live behavior reached inventory.

#### 5.9. SD-ADV-09 [Negative | P2] Verify application behaviour for problem_user

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh browser context. Test data: problem_user / secret_sauce.
    - expect: Login page is visible.
  2. Log in, inspect inventory, and select Price (low to high).
    - expect: Login reaches inventory.
    - expect: Business-standard expected result: sorting changes to low-to-high order.
    - expect: Actual live behavior: sort remained Name A to Z after selecting lohi; this is recorded as a defect.

#### 5.10. SD-ADV-10 [Negative | P2] Verify application behaviour for performance_glitch_user

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Fresh browser context. Test data: performance_glitch_user / secret_sauce.
    - expect: Login page is visible.
  2. Log in and wait for inventory using Playwright web-first assertions only.
    - expect: The user eventually reaches inventory.
    - expect: No hardcoded wait is used.
    - expect: The test validates the configured timeout and actual response timing.
    - expect: The live UI loaded inventory successfully; exact delay was not measured.
