// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('Search for products by name', async ({ page }) => {
    // Navigate to GreenKart home page
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const searchBox = page.locator('input[placeholder="Search for Vegetables and Fruits"]');

    // 1. Click on the search box in the navigation bar and verify focus
    await searchBox.click();
    await expect(searchBox).toBeFocused();

    // 2. Type 'Broccoli' in the search box (intentional miss / verify no results)
    await searchBox.fill('Broccoli');
    await expect(searchBox).toHaveValue('Broccoli');
    // wait for filtering to take effect
    await page.waitForTimeout(1000);

    // Verify the no-results message appears (app uses different spelling)
    const emptyMessage = page.getByText('Sorry, no products matched your search!');
    await expect(emptyMessage).toBeVisible({ timeout: 3000 });

    // 3. Search for the app's spelling 'Brocolli'
    await searchBox.fill('Brocolli');
    await page.waitForTimeout(1000);

    // Use a resilient locator for product heading (partial / regex match)
    const brocolliProduct = page.getByText(/Brocolli\s*-\s*1\s*Kg/i);
    await expect(brocolliProduct).toBeVisible({ timeout: 5000 });

    // Verify another product (e.g., Cauliflower) is not visible after filter
    const cauliflowerProduct = page.getByText(/Cauliflower\s*-\s*1\s*Kg/i);
    await expect(cauliflowerProduct).not.toBeVisible();

    // 4. Clear the search box and search for 'Carrot'
    await searchBox.fill('Carrot');
    await expect(searchBox).toHaveValue('Carrot');
    await page.waitForTimeout(1000);

    const carrotCard = page.locator('.products .product', { hasText: 'Carrot - 1 Kg' }).first();
    await expect(carrotCard).toBeVisible({ timeout: 5000 });
    await expect(carrotCard.locator('p')).toHaveText(/₹?\s*56/);
  });
});
