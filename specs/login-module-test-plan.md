# Login Module Test Plan

## Application Overview

Comprehensive login-module test plan based on specs/login-scenarios.md and live exploration of https://www.saucedemo.com/. Assumes a fresh browser context for each scenario. The application exposes Username and Password textboxes, a Login button, dismissible alert messages, and a post-login inventory page with Open Menu and Logout navigation.

## Test Scenarios

### 1. Login Module - Positive Scenarios

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login navigates to inventory page

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to https://www.saucedemo.com/.
    - expect: The login form is visible with Username and Password fields and a Login button.
    - expect: The accepted usernames and shared password are displayed on the page.
  2. Enter standard_user in Username and secret_sauce in Password.
    - expect: Username contains standard_user.
    - expect: Password contains secret_sauce and is masked.
  3. Click Login.
    - expect: The page navigates to https://www.saucedemo.com/inventory.html.
    - expect: The Products heading and product inventory are visible.
    - expect: The login form is no longer visible.

#### 1.2. Successful login and logout returns to login page

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context, navigate to the login page, enter standard_user and secret_sauce, and click Login.
    - expect: The inventory page loads successfully.
  2. Click Open Menu, then click Logout.
    - expect: The page navigates to https://www.saucedemo.com/.
    - expect: The Username and Password fields and Login button are visible.
    - expect: The inventory page is no longer visible.

### 2. Login Module - Negative Scenarios

**Seed:** `tests/seed.spec.ts`

#### 2.1. Invalid username is rejected

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: The login form is visible.
  2. Enter invalid_username in Username and secret_sauce in Password, then click Login.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Username and password do not match any user in this service.
    - expect: The inventory page is not displayed.

#### 2.2. Invalid password is rejected

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: The login form is visible.
  2. Enter standard_user in Username and wrong_password in Password, then click Login.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Username and password do not match any user in this service.
    - expect: The inventory page is not displayed.

#### 2.3. Locked-out account is rejected

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: The login form is visible.
  2. Enter locked_out_user in Username and secret_sauce in Password, then click Login.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Sorry, this user has been locked out.
    - expect: The inventory page is not displayed.

#### 2.4. Unauthenticated direct navigation is blocked

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate directly to https://www.saucedemo.com/inventory.html.
    - expect: The browser redirects to https://www.saucedemo.com/.
    - expect: The login form is visible.
    - expect: An alert shows: Epic sadface: You can only access '/inventory.html' when you are logged in.
    - expect: The inventory page is not displayed.

### 3. Login Module - Required Field Validation

**Seed:** `tests/seed.spec.ts`

#### 3.1. Both fields empty shows username-required validation

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: Both fields are empty.
  2. Click Login without entering values.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Username is required.
    - expect: The inventory page is not displayed.

#### 3.2. Empty username with password shows username-required validation

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: Both fields are empty.
  2. Enter secret_sauce in Password and leave Username empty, then click Login.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Username is required.
    - expect: The inventory page is not displayed.

#### 3.3. Empty password with username shows password-required validation

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: Both fields are empty.
  2. Enter standard_user in Username and leave Password empty, then click Login.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Password is required.
    - expect: The inventory page is not displayed.

### 4. Login Module - Boundary and Field Behavior

**Seed:** `tests/seed.spec.ts`

#### 4.1. Whitespace-only username is rejected

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: The login form is visible.
  2. Enter three spaces in Username and secret_sauce in Password, then click Login.
    - expect: The page remains on the login URL.
    - expect: An alert shows: Epic sadface: Username and password do not match any user in this service.
    - expect: The inventory page is not displayed.

#### 4.2. Password field masks entered characters

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: The Password field is visible.
  2. Enter secret_sauce in Password.
    - expect: The field's DOM type is password.
    - expect: The entered characters are visually masked.
    - expect: The field value remains secret_sauce for submission.

#### 4.3. Dismiss error restores login form without navigation

**File:** `tests/login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and navigate to the login page.
    - expect: The login form is visible.
  2. Click Login with both fields empty, then click the Dismiss error button.
    - expect: The username-required alert disappears.
    - expect: The Username and Password fields and Login button remain visible.
    - expect: The page remains on the login URL.
