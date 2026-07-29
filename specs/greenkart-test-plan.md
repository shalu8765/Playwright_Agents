# GreenKart E-Commerce Test Plan

## Application Overview

GreenKart is an e-commerce platform for purchasing fresh vegetables and fruits. Users can browse products, search for items, adjust quantities, add items to cart, and proceed to checkout. The application features a product catalog with multiple vegetables and fruits, a shopping cart, and navigation to related services like flight booking.

## Test Scenarios

### 1. Product Browsing

**Seed:** `tests/seed.spec.ts`

#### 1.1. User can view all available products

**File:** `tests/product-browsing/view-all-products.spec.ts`

**Steps:**
  1. Navigate to the GreenKart homepage
    - expect: Page loads successfully
    - expect: Product grid is displayed with multiple products
  2. Scroll through the product list
    - expect: All products are visible with product details (name, price, quantity controls)
    - expect: Product cards display correctly
  3. Verify each product card contains: product image, product name, price, quantity controls, and ADD TO CART button
    - expect: All required elements are present on each product card

#### 1.2. User can increase product quantity before adding to cart

**File:** `tests/product-browsing/increase-quantity.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads with products displayed
  2. Locate a product (e.g., Broccoli) and click the + button next to the quantity
    - expect: Quantity increases from 1 to 2
    - expect: The quantity spinbutton updates to show the new value
  3. Click the + button multiple times (3-5 times)
    - expect: Quantity continues to increment with each click
    - expect: No maximum limit is visible or enforced

#### 1.3. User can decrease product quantity

**File:** `tests/product-browsing/decrease-quantity.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads with products
  2. Increase quantity of a product to 3 by clicking + button
    - expect: Quantity is now 3
  3. Click the - button next to the quantity
    - expect: Quantity decreases to 2
    - expect: Spinbutton reflects the change
  4. Continue clicking - button to reach quantity 1
    - expect: Quantity decreases to 1
  5. Attempt to click - button when quantity is 1
    - expect: Quantity remains at 1 or decreases to 0
    - expect: Behavior is consistent

#### 1.4. User can manually enter quantity in the spinbutton

**File:** `tests/product-browsing/manual-quantity-entry.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Click on the quantity spinbutton for a product
    - expect: Spinbutton is focused and ready for input
  3. Clear the current value and type '5'
    - expect: Quantity spinbutton shows value 5
  4. Type a large number like '100'
    - expect: Spinbutton accepts the value or enforces a maximum limit

### 2. Search Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. User can search for vegetables

**File:** `tests/search/search-vegetables.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads with search box visible
  2. Click on the search box with placeholder 'Search for Vegetables and Fruits'
    - expect: Search box is focused and ready for input
  3. Type 'broccoli' in the search box
    - expect: Search box displays the typed text
  4. Press Enter or click the search button
    - expect: Product list filters to show only broccoli
    - expect: Irrelevant products are hidden

#### 2.2. User can search with partial product names

**File:** `tests/search/search-partial-name.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Click on the search box and type 'cau'
    - expect: Search box contains 'cau'
  3. Press Enter
    - expect: Results show Cauliflower or products starting with 'cau'
    - expect: Search is case-insensitive

#### 2.3. User can clear search and view all products again

**File:** `tests/search/clear-search.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage and search for a product
    - expect: Filtered results are displayed
  2. Clear the search box
    - expect: All products are displayed again

#### 2.4. Search returns no results for non-existent products

**File:** `tests/search/search-no-results.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Search for a non-existent product like 'xyz123'
    - expect: No products are displayed
    - expect: A 'no results' message may appear or product grid is empty

### 3. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. User can add a single product to cart

**File:** `tests/shopping-cart/add-single-product.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads with products
  2. Click ADD TO CART button for Broccoli
    - expect: Button is clicked successfully
    - expect: Product is added to cart
  3. Verify cart icon or badge shows item count
    - expect: Cart displays the count of items (e.g., badge showing '1')

#### 3.2. User can add multiple products to cart

**File:** `tests/shopping-cart/add-multiple-products.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Add Broccoli to cart
    - expect: Broccoli is added
  3. Add Cauliflower to cart
    - expect: Cauliflower is added
  4. Add Cucumber to cart
    - expect: Cucumber is added
  5. Verify cart badge shows '3' items
    - expect: Cart icon displays correct item count

#### 3.3. User can add product with custom quantity to cart

**File:** `tests/shopping-cart/add-with-custom-quantity.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Increase Carrot quantity to 3
    - expect: Quantity spinbutton shows 3
  3. Click ADD TO CART for Carrot
    - expect: 3 units of Carrot are added to cart
  4. Check cart to verify 3 units of Carrot are present
    - expect: Cart displays Carrot with quantity 3

#### 3.4. User can view cart contents

**File:** `tests/shopping-cart/view-cart.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage and add items to cart (e.g., Broccoli, Cauliflower)
    - expect: Items are added to cart
  2. Click on Cart icon in the header
    - expect: Cart page loads
    - expect: All added items are displayed
    - expect: Item details include product name, quantity, price, and total

#### 3.5. Cart displays correct total price

**File:** `tests/shopping-cart/verify-total-price.spec.ts`

**Steps:**
  1. Add Broccoli (₹120) and Cauliflower (₹60) to cart
    - expect: Items are added
  2. Open cart
    - expect: Cart displays subtotal: ₹180 or ₹240 (depending on quantities)
    - expect: Total is correctly calculated

#### 3.6. User can remove items from cart

**File:** `tests/shopping-cart/remove-from-cart.spec.ts`

**Steps:**
  1. Navigate to cart with items
    - expect: Cart displays multiple items
  2. Click remove or delete button for a product
    - expect: Product is removed from cart
    - expect: Cart total is updated
    - expect: Item count decreases

#### 3.7. User can update quantity in cart

**File:** `tests/shopping-cart/update-quantity-in-cart.spec.ts`

**Steps:**
  1. Add a product to cart and open cart
    - expect: Product is displayed in cart
  2. Increase or decrease the quantity of the product in cart
    - expect: Quantity updates
    - expect: Total price is recalculated

### 4. Navigation

**Seed:** `tests/seed.spec.ts`

#### 4.1. User can navigate to Top Deals page

**File:** `tests/navigation/top-deals.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Click on 'Top Deals' link in header
    - expect: Top Deals page loads
    - expect: Special offers or discounted products are displayed

#### 4.2. User can navigate to Flight Booking page

**File:** `tests/navigation/flight-booking.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Homepage loads
  2. Click on 'Flight Booking' link
    - expect: Redirects to Flight Booking page or related service
    - expect: New page loads successfully

#### 4.3. User can navigate back to home from other pages

**File:** `tests/navigation/return-to-home.spec.ts`

**Steps:**
  1. Navigate to another page (e.g., Top Deals)
    - expect: Other page loads
  2. Click on GREENKART logo or Home link
    - expect: User is redirected to homepage
    - expect: Product grid is displayed

### 5. Edge Cases and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 5.1. Page loads with reasonable performance

**File:** `tests/edge-cases/page-performance.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage
    - expect: Page loads within 3-5 seconds
    - expect: All products and elements are rendered
    - expect: No broken images or elements

#### 5.2. Cart is empty when no items are added

**File:** `tests/edge-cases/empty-cart.spec.ts`

**Steps:**
  1. Navigate to GreenKart homepage without adding any items
    - expect: Cart badge shows 0 or is empty
  2. Click on Cart
    - expect: Cart page displays 'Empty Cart' message
    - expect: No items are listed

#### 5.3. Large quantities can be added

**File:** `tests/edge-cases/large-quantity.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads
  2. Set quantity to a large number (999 or 1000)
    - expect: System accepts the value or enforces a reasonable maximum
  3. Add to cart
    - expect: Large quantity is added or error message is shown

#### 5.4. External links open correctly

**File:** `tests/edge-cases/external-links.spec.ts`

**Steps:**
  1. Click on 'Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire' banner
    - expect: Link opens in a new tab or navigates to TechSmartHire site
    - expect: No error occurs

#### 5.5. Product prices display correctly

**File:** `tests/edge-cases/price-display.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: All products display prices with currency symbol (₹)
  2. Verify pricing for multiple products
    - expect: All prices are numeric values and properly formatted

### 6. Responsive Design and UI

**Seed:** `tests/seed.spec.ts`

#### 6.1. Header elements are properly aligned

**File:** `tests/ui/header-layout.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Header contains GREENKART logo, search box, and navigation links
  2. Verify header elements are visible and properly spaced
    - expect: Logo is on the left, search in the center, navigation links on the right
    - expect: Elements do not overlap

#### 6.2. Product cards maintain consistent layout

**File:** `tests/ui/product-card-layout.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Product cards are displayed in a grid
  2. Verify all product cards have the same height and width
    - expect: Grid layout is consistent and aligned

#### 6.3. Buttons are clickable and have proper styling

**File:** `tests/ui/button-styling.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: ADD TO CART buttons are green and clearly visible
  2. Verify buttons are clickable and have hover effects
    - expect: Button styling changes on hover
    - expect: Button text is readable
