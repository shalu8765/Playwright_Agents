// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('User can clear search and view all products again', async ({ page }) => {
    // 1. Navigate to GreenKart homepage and search for a product
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle(/GreenKart/);

    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    // Note: app product name is 'Brocolli' (single c) — search filters in real-time
    await searchBox.fill('Brocolli');

    // Verify: Filtered results are displayed
    const filteredHeadings = page.locator('.products h4');
    await expect(filteredHeadings).toHaveCount(1);

    // 2. Clear the search box
    await searchBox.clear();

    // Verify: All products are displayed again
    const allHeadings = page.locator('.products h4');
    const totalCount = await allHeadings.count();
    expect(totalCount).toBeGreaterThan(1);
  });
});
