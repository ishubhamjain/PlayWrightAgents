// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('Search functionality with special characters', async ({ page }) => {
    // Navigate to GreenKart home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const searchBox = page.locator('input[placeholder="Search for Vegetables and Fruits"]');

    // 1. Click in the search box
    await searchBox.click();

    // 2. Type '@#$%' in the search box
    await searchBox.fill('@#$%');

    // 3. Wait for results to update and verify no matches
    const emptyMessage = page.locator('text=Sorry, no products matched your search!');
    await expect(emptyMessage).toBeVisible();

    // Verify: No visible 'Error' text on page (no user-facing errors)
    await expect(page.locator('text=Error')).toHaveCount(0);
  });
});
