// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('User can search for vegetables', async ({ page }) => {
    // 1. Navigate to GreenKart homepage
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle(/GreenKart/);

    // 2. Click on the search box with placeholder 'Search for Vegetables and Fruits'
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await expect(searchBox).toBeVisible();
    await searchBox.click();

    // 3. Type 'Brocolli' in the search box — search filters in real-time as you type
    await searchBox.fill('Brocolli');
    await expect(searchBox).toHaveValue('Brocolli');

    // Verify: Product list filters to show only Brocolli, irrelevant products are hidden
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    const allProductHeadings = page.locator('.products h4');
    const count = await allProductHeadings.count();
    expect(count).toBe(1);
  });
});
