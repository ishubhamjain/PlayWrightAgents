// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('Search with no matching results', async ({ page }) => {
    // Navigate to GreenKart home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const searchBox = page.locator('input[placeholder="Search for Vegetables and Fruits"]');

    // 1. Type 'XYZ123' (non-existent product) in the search box
    await searchBox.click();
    await searchBox.fill('XYZ123');

    // Verify: No product cards should be displayed and empty message is shown
    const emptyMessage = page.locator('text=Sorry, no products matched your search!');
    await expect(emptyMessage).toBeVisible();

    // 2. Clear the search box to reset the product display
    await searchBox.click();
    await page.keyboard.press('Control+a');
    await page.keyboard.press('Backspace');

    // Verify: All products are displayed again (example product visible)
    await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
  });
});
