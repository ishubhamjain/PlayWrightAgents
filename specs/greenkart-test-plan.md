# GreenKart E-commerce Application Test Plan

## Application Overview

GreenKart is a vegetable and fruits e-commerce web application that allows users to browse products, search for items, manage a shopping cart, view promotional offers, and proceed to checkout. The application features a responsive product catalog, shopping cart functionality, a dedicated offers page with pagination and sorting capabilities, and comprehensive navigation controls.

## Test Scenarios

### 1. Product Browsing and Display

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify home page loads with product catalog

**File:** `tests/product-browsing/home-page-display.spec.ts`

**Steps:**
  1. Navigate to GreenKart home page (https://rahulshettyacademy.com/seleniumPractise/#/)
    - expect: Page title should be 'GreenKart - veg and fruits kart'
    - expect: Product catalog should display with multiple product cards in a grid layout
    - expect: Each product card should show product image, name, and price
    - expect: Navigation bar should display with logo, search box, Top Deals link, and Cart icon
  2. Verify the layout displays multiple product categories including vegetables and fruits
    - expect: Products like Broccoli, Cauliflower, Cucumber, Beetroot, Carrot, Tomato, Beans, Brinjal, Capsicum, Mushroom, Potato should be visible
    - expect: Each product should display the price in Indian Rupees (₹)
    - expect: Footer should contain copyright information
  3. Scroll down to view all available products on the page
    - expect: All product cards should be properly rendered and visible
    - expect: Prices should be correctly displayed for all products
    - expect: No broken images or layout issues should occur

#### 1.2. Verify product card structure and information

**File:** `tests/product-browsing/product-card-structure.spec.ts`

**Steps:**
  1. Examine the first product card (Broccoli - 1 Kg)
    - expect: Product image should be displayed with correct alt text
    - expect: Product name 'Broccoli - 1 Kg' should be shown
    - expect: Price '₹ 120' should be displayed
    - expect: Quantity control section with '-' button, quantity input field (default value 1), and '+' button should be present
    - expect: ADD TO CART button should be present and clickable
  2. Inspect the quantity input field for the Broccoli product
    - expect: Input field should display the current quantity (default: 1)
    - expect: Field should be read-only or show visual indication of quantity
    - expect: '-' and '+' buttons should be adjacent to the quantity field
  3. Verify all product cards follow the same structure across the catalog
    - expect: Every product card should have the same layout and element arrangement
    - expect: Consistency in spacing and styling should be maintained across all product cards

#### 1.3. Verify product prices are displayed correctly

**File:** `tests/product-browsing/product-prices.spec.ts`

**Steps:**
  1. List all products and verify their displayed prices
    - expect: Broccoli - 1 Kg: ₹ 120
    - expect: Cauliflower - 1 Kg: ₹ 60
    - expect: Cucumber - 1 Kg: ₹ 48
    - expect: Beetroot - 1 Kg: ₹ 32
    - expect: Carrot - 1 Kg: ₹ 56
    - expect: Tomato - 1 Kg: ₹ 16
    - expect: Beans - 1 Kg: ₹ 82
    - expect: Brinjal - 1 Kg: ₹ 35
    - expect: Capsicum: ₹ 60
    - expect: Mushroom - 1 Kg: ₹ 75
    - expect: Potato - 1 Kg: ₹ 22 or higher
  2. Verify that prices are displayed in Indian Rupee currency format (₹)
    - expect: All prices should use the ₹ symbol
    - expect: Price format should be consistent across all products

### 2. Search Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search for products by name

**File:** `tests/search/search-by-name.spec.ts`

**Steps:**
  1. Click on the search box in the navigation bar
    - expect: Search box should be focused and ready for input
    - expect: Cursor should be visible in the search box
  2. Type 'Broccoli' in the search box
    - expect: Search box should display the typed text 'Broccoli'
    - expect: Product catalog should be filtered to show only Broccoli products
  3. Verify search results show only the matching product
    - expect: Only Broccoli - 1 Kg product card should be displayed
    - expect: All other product cards should be hidden or removed from view
  4. Clear the search box and search for 'Carrot'
    - expect: Search box should be empty after clearing
    - expect: Product catalog should update to show only Carrot products
    - expect: Carrot - 1 Kg product card should be displayed

#### 2.2. Search with partial product name

**File:** `tests/search/search-partial-name.spec.ts`

**Steps:**
  1. Clear the search box and type 'Cauli' (partial name of Cauliflower)
    - expect: Search should be case-insensitive or handle partial matches
    - expect: Cauliflower - 1 Kg product should be displayed in search results
  2. Type 'Bean' in the search box to find Beans
    - expect: Beans - 1 Kg product should be displayed in search results

#### 2.3. Search with no matching results

**File:** `tests/search/search-no-results.spec.ts`

**Steps:**
  1. Type 'XYZ123' (non-existent product) in the search box
    - expect: No product cards should be displayed
    - expect: Message indicating no results found should be shown, or product section should be empty
  2. Clear the search box to reset the product display
    - expect: All products should be displayed again in the catalog

#### 2.4. Search functionality with special characters

**File:** `tests/search/search-special-characters.spec.ts`

**Steps:**
  1. Type special characters like '@#$%' in the search box
    - expect: Search should handle special characters gracefully
    - expect: No errors should occur
    - expect: Results should show no matches or products if special characters are part of product names

### 3. Quantity Controls

**Seed:** `tests/seed.spec.ts`

#### 3.1. Increase product quantity using + button

**File:** `tests/quantity/increase-quantity.spec.ts`

**Steps:**
  1. Locate the Broccoli product card and observe the initial quantity (should be 1)
    - expect: Quantity input field should display value '1'
  2. Click the '+' button next to the Broccoli quantity field
    - expect: Quantity should increase to 2
    - expect: Quantity input field should now display '2'
  3. Click the '+' button multiple times to increase quantity to 5
    - expect: Quantity should increment by 1 with each click
    - expect: Final quantity should be 5
  4. Continue clicking '+' button to test if there's a maximum quantity limit
    - expect: Quantity should continue to increment
    - expect: If a maximum exists, quantity should not increase beyond the limit

#### 3.2. Decrease product quantity using - button

**File:** `tests/quantity/decrease-quantity.spec.ts`

**Steps:**
  1. Click the '+' button for Cauliflower to increase quantity to 3
    - expect: Quantity should be 3
  2. Click the '-' button to decrease the quantity
    - expect: Quantity should decrease to 2
  3. Continue clicking '-' button until quantity reaches 1
    - expect: Quantity should decrement by 1 with each click
    - expect: Final quantity should be 1
  4. Try clicking '-' button when quantity is 1
    - expect: Quantity should either remain 1 or show a minimum limit message
    - expect: Quantity should not go below 1

#### 3.3. Quantity changes persist across different products

**File:** `tests/quantity/quantity-persistence.spec.ts`

**Steps:**
  1. Set Cucumber quantity to 3 using the '+' button
    - expect: Cucumber quantity field should display 3
  2. Set Beetroot quantity to 2 using the '+' button
    - expect: Beetroot quantity field should display 2
    - expect: Cucumber quantity should still be 3
  3. Scroll up and down to verify quantities are maintained
    - expect: All previously set quantities should remain unchanged

### 4. Add to Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 4.1. Add single product to cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Observe the cart icon in the navigation bar showing 'Items : 0' and 'Price : 0'
    - expect: Cart should be empty initially
    - expect: Item count should be 0
    - expect: Total price should be 0
  2. Click the ADD TO CART button for Broccoli (₹ 120)
    - expect: ADD TO CART button should respond to the click
    - expect: Cart item count should update to 1
    - expect: Cart total price should update to 120
  3. Verify the cart icon displays the updated values
    - expect: Cart icon should show 'Items : 1'
    - expect: Cart icon should show 'Price : 120'

#### 4.2. Add multiple different products to cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Start with an empty cart
    - expect: Cart should display 'Items : 0' and 'Price : 0'
  2. Add Broccoli (₹ 120) to cart
    - expect: Cart should show 'Items : 1' and 'Price : 120'
  3. Add Cauliflower (₹ 60) to cart
    - expect: Cart should show 'Items : 2' and 'Price : 180' (120 + 60)
  4. Add Carrot (₹ 56) to cart
    - expect: Cart should show 'Items : 3' and 'Price : 236' (120 + 60 + 56)

#### 4.3. Add product with increased quantity

**File:** `tests/cart/add-with-quantity.spec.ts`

**Steps:**
  1. Reset cart to empty state (if not already empty)
    - expect: Cart should show 0 items and 0 price
  2. Set Tomato quantity to 3 using the '+' button
    - expect: Tomato quantity should be 3
  3. Click ADD TO CART button for Tomato (₹ 16 × 3 = ₹ 48)
    - expect: Cart should show 'Items : 3'
    - expect: Cart should show 'Price : 48'

#### 4.4. Add same product multiple times

**File:** `tests/cart/add-duplicate-product.spec.ts`

**Steps:**
  1. Ensure cart is empty
    - expect: Cart should display 0 items and 0 price
  2. Add Beans (₹ 82) with quantity 1
    - expect: Cart should show 'Items : 1' and 'Price : 82'
  3. Reset Beans quantity back to 1 and add it again
    - expect: Cart should show 'Items : 2' and 'Price : 164' (82 + 82)
  4. Verify whether duplicate products are stacked or shown separately
    - expect: Behavior should be consistent - either items combine or are listed separately

### 5. Cart Operations

**Seed:** `tests/seed.spec.ts`

#### 5.1. View cart dropdown by clicking cart icon

**File:** `tests/cart-ops/view-cart-dropdown.spec.ts`

**Steps:**
  1. Add a product (e.g., Broccoli) to the cart
    - expect: Cart should update to show 1 item
  2. Click on the Cart icon in the navigation bar
    - expect: A dropdown menu or overlay should appear
    - expect: Dropdown should display the list of items in the cart
    - expect: Each item should show its name, quantity, and price
    - expect: A 'PROCEED TO CHECKOUT' button should be visible

#### 5.2. View multiple items in cart dropdown

**File:** `tests/cart-ops/view-multiple-items-dropdown.spec.ts`

**Steps:**
  1. Add three different products to the cart (e.g., Broccoli, Cauliflower, Carrot)
    - expect: Cart should show 3 items
  2. Click on the Cart icon to open the dropdown
    - expect: All three products should be listed in the cart dropdown
    - expect: Each item should display its name, quantity, and individual price
    - expect: Total price should be displayed correctly

#### 5.3. Remove item from cart using dropdown

**File:** `tests/cart-ops/remove-item-from-cart.spec.ts`

**Steps:**
  1. Add three products to the cart
    - expect: Cart should show 3 items
  2. Click on the Cart icon to open the dropdown
    - expect: Cart dropdown should display all three items
  3. Locate and click the remove button (× or similar) for the second item
    - expect: The clicked item should be removed from the cart dropdown
    - expect: Cart item count should decrease to 2
    - expect: Cart total price should be recalculated and updated
    - expect: The remove button click should be responsive
  4. Verify the cart count and price update correctly
    - expect: Cart icon should display 'Items : 2'
    - expect: New total price should reflect the removal

#### 5.4. Remove all items from cart

**File:** `tests/cart-ops/remove-all-items.spec.ts`

**Steps:**
  1. Add two products to the cart
    - expect: Cart should show 2 items
  2. Click on the Cart icon to open the dropdown
    - expect: Both items should be displayed in the dropdown
  3. Click the remove button for the first item
    - expect: Item should be removed
    - expect: Cart should show 1 item
  4. Click the remove button for the remaining item
    - expect: Item should be removed
    - expect: Cart should become empty and show 'Items : 0' and 'Price : 0'

#### 5.5. Proceed to checkout from cart dropdown

**File:** `tests/cart-ops/proceed-to-checkout.spec.ts`

**Steps:**
  1. Add one or more products to the cart
    - expect: Cart should contain items
  2. Click on the Cart icon to open the dropdown
    - expect: Cart dropdown should display all items
    - expect: 'PROCEED TO CHECKOUT' button should be visible
  3. Click the 'PROCEED TO CHECKOUT' button
    - expect: Page should navigate to checkout process
    - expect: Cart items should be retained and visible during checkout

### 6. Top Deals and Offers Page

**Seed:** `tests/seed.spec.ts`

#### 6.1. Navigate to Top Deals page

**File:** `tests/offers/navigate-to-offers.spec.ts`

**Steps:**
  1. Click on 'Top Deals' link in the navigation bar
    - expect: Page should navigate to the Top Deals/Offers page
    - expect: URL should change to '#/offers'
    - expect: Page title should remain 'GreenKart - veg and fruits kart'
    - expect: Offers table should be displayed with columns: Veg/fruit name, Price, Discount price
  2. Verify the offers page layout
    - expect: Table should display offers with discounted prices
    - expect: Pagination controls should be visible
    - expect: Page size selector should be present
    - expect: Search field for filtering offers should be available

#### 6.2. View offers in table format

**File:** `tests/offers/view-offers-table.spec.ts`

**Steps:**
  1. Navigate to Top Deals page and examine the table data
    - expect: Table should display products with original and discounted prices
    - expect: Products might include: Wheat, Tomato, Strawberry, Rice, Potato, and others
    - expect: Each row should have three columns: product name, original price, and discounted price
  2. Verify the first page shows 5 items (default page size)
    - expect: Default page size should be 5 items per page
    - expect: If there are more items, pagination should be available

#### 6.3. Test page size selector

**File:** `tests/offers/page-size-selector.spec.ts`

**Steps:**
  1. Locate the page size dropdown on the offers page
    - expect: Dropdown should show options: 5, 10, 20 items per page
    - expect: Default selection should be 5
  2. Select '10' from the page size dropdown
    - expect: Table should update to display 10 items per page
    - expect: Pagination controls should adjust accordingly
  3. Select '20' from the page size dropdown
    - expect: Table should update to display 20 items per page (if that many exist)
  4. Select '5' from the page size dropdown
    - expect: Table should update back to displaying 5 items per page

#### 6.4. Test pagination controls

**File:** `tests/offers/pagination-controls.spec.ts`

**Steps:**
  1. Ensure page size is set to 5 and observe pagination controls
    - expect: Page should display 5 items
    - expect: Pagination buttons should show: First, Previous, numbered pages (e.g., 1, 2, 3, 4), Next, Last
    - expect: Page 1 should be highlighted as current page
  2. Click 'Next' button to go to page 2
    - expect: Table should update to show items from page 2
    - expect: Page 2 should be highlighted as current page
    - expect: 'Previous' button should now be enabled
  3. Click 'Last' button to go to the last page
    - expect: Table should update to show the last page of results
    - expect: Last page number should be highlighted
    - expect: 'Next' button should be disabled if already on the last page
  4. Click 'First' button to return to page 1
    - expect: Table should update to show page 1 items
    - expect: Page 1 should be highlighted
  5. Click on a specific page number (e.g., page 3)
    - expect: Table should update to show that page's items
    - expect: Selected page number should be highlighted

#### 6.5. Search within offers table

**File:** `tests/offers/search-offers.spec.ts`

**Steps:**
  1. Locate the search field on the offers page
    - expect: Search field should be visible with label 'Search:'
  2. Type 'Tomato' in the search field
    - expect: Table should be filtered to show only products matching 'Tomato'
    - expect: Tomato offer should be displayed if available
  3. Clear the search field
    - expect: All offers should be displayed again
  4. Type a non-existent product name (e.g., 'XYZ')
    - expect: No results should be displayed
    - expect: Table should show no matching offers

#### 6.6. Test sortable columns

**File:** `tests/offers/sortable-columns.spec.ts`

**Steps:**
  1. Click on the 'Veg/fruit name' column header
    - expect: Table should sort by product name in ascending order
    - expect: Column header should show a sort indicator (e.g., arrow or highlight)
  2. Click on the 'Veg/fruit name' column header again
    - expect: Table should sort by product name in descending order
  3. Click on the 'Price' column header
    - expect: Table should sort by price in ascending or descending order
  4. Click on the 'Discount price' column header
    - expect: Table should sort by discount price in ascending or descending order

#### 6.7. Test delivery date picker

**File:** `tests/offers/delivery-date-picker.spec.ts`

**Steps:**
  1. Locate the 'Delivery Date' picker at the bottom of the offers page
    - expect: Date picker should be visible
    - expect: It should show date input fields (day/month/year) or a calendar interface
    - expect: Current or default date should be pre-filled
  2. Interact with the date picker to change the delivery date
    - expect: Date fields should be editable or clickable
    - expect: Navigation buttons or calendar interface should allow date selection

### 7. Navigation and Links

**Seed:** `tests/seed.spec.ts`

#### 7.1. Logo navigation to home page

**File:** `tests/navigation/logo-click.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page
    - expect: Page should display offers table
    - expect: URL should be '#/offers'
  2. Click on the GREENKART logo in the navigation bar
    - expect: Page should navigate back to home page
    - expect: URL should change to '#/' (or similar home URL)
    - expect: Product catalog should be displayed

#### 7.2. Top Deals link navigation

**File:** `tests/navigation/top-deals-link.spec.ts`

**Steps:**
  1. From home page, click on 'Top Deals' link
    - expect: Page should navigate to Top Deals page
    - expect: Offers table should be displayed
    - expect: URL should change to '#/offers'

#### 7.3. Flight Booking external link

**File:** `tests/navigation/flight-booking-link.spec.ts`

**Steps:**
  1. Click on 'Flight Booking' link in the navigation bar
    - expect: External link should open in a new tab or redirect to: 'https://rahulshettyacademy.com/dropdownsPractise/'

#### 7.4. Cart link navigation

**File:** `tests/navigation/cart-link.spec.ts`

**Steps:**
  1. Add a product to the cart and click on the Cart icon/link
    - expect: Cart dropdown should appear or navigate to cart page
    - expect: Cart should display the added items

### 8. Edge Cases and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 8.1. Navigate back from offers page to home

**File:** `tests/edge-cases/navigate-back.spec.ts`

**Steps:**
  1. Navigate to Top Deals page
    - expect: Page should display offers
  2. Click browser back button
    - expect: Should return to home page
    - expect: Product catalog should be displayed

#### 8.2. Page refresh maintains cart state

**File:** `tests/edge-cases/refresh-maintains-cart.spec.ts`

**Steps:**
  1. Add multiple products to cart
    - expect: Cart should display multiple items with correct total
  2. Refresh the page (F5 or Ctrl+R)
    - expect: Page should reload
    - expect: Cart state should be maintained or cleared based on application design
    - expect: This test verifies the expected behavior

#### 8.3. Cart persistence on navigation

**File:** `tests/edge-cases/cart-persistence-navigation.spec.ts`

**Steps:**
  1. Add products to cart from home page
    - expect: Cart should show items and total
  2. Navigate to Top Deals page
    - expect: Cart should maintain its state
    - expect: Cart count and price should remain the same
  3. Navigate back to home page
    - expect: Cart should still contain the same items

#### 8.4. Rapid quantity changes

**File:** `tests/edge-cases/rapid-quantity-changes.spec.ts`

**Steps:**
  1. Rapidly click the '+' button multiple times on a product
    - expect: Quantity should increment consistently
    - expect: No JavaScript errors should occur
    - expect: UI should remain responsive
  2. Rapidly click the '-' button multiple times
    - expect: Quantity should decrement consistently
    - expect: Should not go below 1

#### 8.5. Multiple simultaneous cart operations

**File:** `tests/edge-cases/multiple-cart-operations.spec.ts`

**Steps:**
  1. Add a product to cart, then add another product, then remove the first product in rapid succession
    - expect: All operations should complete successfully
    - expect: Cart should accurately reflect all changes
    - expect: No duplicate items or missing items

#### 8.6. Search box with spaces and special formatting

**File:** `tests/edge-cases/search-formatting.spec.ts`

**Steps:**
  1. Type '  Broccoli  ' (with leading and trailing spaces) in search box
    - expect: Search should handle spaces gracefully
    - expect: Broccoli product should be found
  2. Type 'BROCCOLI' (all uppercase) in search box
    - expect: Search should be case-insensitive
    - expect: Broccoli product should be found

### 9. Integration and End-to-End Flows

**Seed:** `tests/seed.spec.ts`

#### 9.1. Complete purchase flow - browse, search, add, and checkout

**File:** `tests/integration/complete-purchase-flow.spec.ts`

**Steps:**
  1. Start from GreenKart home page with empty cart
    - expect: Cart should show 0 items and 0 price
  2. Search for 'Tomato' using the search box
    - expect: Tomato product should be filtered and displayed
  3. Increase Tomato quantity to 2 and add to cart
    - expect: Cart should update to show 2 items
    - expect: Cart price should show total for 2 Tomatoes (₹ 32)
  4. Clear search to view all products again
    - expect: All products should be displayed again
  5. Add Broccoli with quantity 1 to cart
    - expect: Cart should show 3 items total
    - expect: Cart price should be updated (₹ 32 + ₹ 120 = ₹ 152)
  6. Click on Cart icon and verify items
    - expect: Cart dropdown should show Tomato (qty: 2) and Broccoli (qty: 1)
    - expect: Total price should be correct
  7. Click 'PROCEED TO CHECKOUT' button
    - expect: Should navigate to checkout page or process

#### 9.2. Browse offers and compare with home page prices

**File:** `tests/integration/offers-comparison.spec.ts`

**Steps:**
  1. Note the price of Tomato on home page (₹ 16)
    - expect: Home page should show Tomato at ₹ 16
  2. Navigate to Top Deals page
    - expect: Offers page should load
  3. Search for 'Tomato' in offers
    - expect: Tomato offer should be displayed with discounted price
    - expect: Discounted price should be different from home page price
  4. Navigate back to home page
    - expect: Tomato should still show original price of ₹ 16

#### 9.3. Add from offers page and verify in cart

**File:** `tests/integration/add-from-offers-then-cart.spec.ts`

**Steps:**
  1. Add a product from home page (e.g., Beans)
    - expect: Cart should show 1 item
  2. Navigate to Top Deals page
    - expect: Offers page should display
    - expect: Cart should still show 1 item
  3. Navigate back to home page
    - expect: Cart should still show the previously added item
    - expect: Product catalog should be displayed

#### 9.4. Verify price calculation in cart

**File:** `tests/integration/price-calculation.spec.ts`

**Steps:**
  1. Add Broccoli (₹ 120) with quantity 2 to cart
    - expect: Cart price should show 240 (120 × 2)
  2. Add Tomato (₹ 16) with quantity 3 to cart
    - expect: Cart price should show 288 (240 + 48)
  3. Remove Tomato from cart
    - expect: Cart price should return to 240 (only Broccoli × 2)
  4. Verify cart calculation through dropdown
    - expect: Cart dropdown should show correct item count and total price
