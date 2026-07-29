// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('User can search with partial product names', async ({ page }) => {
    // 1. Navigate to GreenKart homepage
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle(/GreenKart/);

    // 2. Click on the search box and type 'cau'
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await searchBox.click();
    await searchBox.fill('cau');
    await expect(searchBox).toHaveValue('cau');

    // 3. Search filters in real-time — no Enter needed
    // Verify: Results show Cauliflower, search is case-insensitive
    await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
    const allProductHeadings = page.locator('.products h4');
    const count = await allProductHeadings.count();
    expect(count).toBe(1);
  });
});
