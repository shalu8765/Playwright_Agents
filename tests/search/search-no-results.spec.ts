// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('Search returns no results for non-existent products', async ({ page }) => {
    // 1. Navigate to GreenKart homepage
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle(/GreenKart/);

    // 2. Search for a non-existent product like 'xyz123'
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await searchBox.fill('xyz123');
    await page.keyboard.press('Enter');

    // Verify: No products are displayed, product grid is empty
    const productHeadings = page.locator('.products h4');
    const count = await productHeadings.count();
    expect(count).toBe(0);
  });
});
