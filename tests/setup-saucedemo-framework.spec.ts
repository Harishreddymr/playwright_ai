import { test, expect } from '@playwright/test';

test('SauceDemo framework setup complete', async ({ page }) => {
  await expect(page).toHaveURL('about:blank');
});
