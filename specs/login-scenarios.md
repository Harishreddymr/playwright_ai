
# Login Module Test Plan

## Application
Login module of the web application.

## Positive Scenarios

1. Verify login with valid username and password.
2. Verify user navigates to the dashboard.
3. Verify the username is displayed correctly.
4. Verify successful login and logout.

## Negative Scenarios

1. Verify login with invalid username.
2. Verify login with invalid password.
3. Verify login with empty username.
4. Verify login with empty password.
5. Verify login with both fields empty.

## Validation Scenarios

1. Verify mandatory field validation.
2. Verify error message for invalid credentials.
3. Verify password field masks entered characters.
4. Verify login button behaviour when fields are empty.

## Expected Results

- Valid credentials should allow login.
- Invalid credentials should display an appropriate error.
- Empty fields should display validation messages.
- Users should not reach the dashboard without authentication.
