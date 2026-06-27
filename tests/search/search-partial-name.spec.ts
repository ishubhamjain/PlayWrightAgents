// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('Search with partial product name', async ({ page }) => {
    // Navigate to GreenKart home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    // 1. Use the search input by placeholder and type 'Cauli' (partial name of Cauliflower)
    const searchBox = page.locator('input[placeholder="Search for Vegetables and Fruits"]');
    await searchBox.click();
    await searchBox.fill('Cauli');
    await page.waitForTimeout(800);

    // Verify Cauliflower - 1 Kg product is displayed in search results (partial match)
    const cauliflowerCard = page.locator('.products .product', { hasText: 'Cauliflower - 1 Kg' }).first();
    await expect(cauliflowerCard).toBeVisible({ timeout: 3000 });
    await expect(cauliflowerCard.locator('p')).toHaveText(/₹?\s*60/);

    // 2. Type 'Bean' in the search box to find Beans
    await searchBox.fill('Bean');
    await page.waitForTimeout(800);

    // Verify Beans - 1 Kg product is displayed in search results
    const beansCard = page.locator('.products .product', { hasText: 'Beans - 1 Kg' }).first();
    await expect(beansCard).toBeVisible({ timeout: 3000 });
    await expect(beansCard.locator('p')).toHaveText(/₹?\s*82/);
  });
});
