import { test, expect } from '@playwright/test';

test('E-commerce Flow: Login, Add iPhone to Cart, Checkout', async ({ page }) => {
  // Step 1: Login
  console.log('Step 1: Navigating to login page...');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  console.log('Step 2: Filling login credentials...');
  await page.getByLabel('Username:').fill('rahulshettyacademy');
  await page.getByLabel('Password:').fill('Learning@830$3mK2');
  
  console.log('Step 3: Clicking Sign In...');
  await page.getByRole('button', { name: 'Sign In' }).click();
  
  // Wait for products to load
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('✓ Login successful!');
  
  // Step 2: Find and add iPhone to cart
  console.log('Step 4: Finding iPhone product...');
  
  // Get all app-product elements
  const productElements = page.locator('app-product');
  const count = await productElements.count();
  console.log(`Found ${count} products on page`);
  
  let found = false;
  
  // Loop through products and find iPhone
  for (let i = 0; i < count; i++) {
    const product = productElements.nth(i);
    
    // Get product name from h4
    const productNameElement = product.locator('h4');
    const productName = await productNameElement.innerText().catch(() => '');
    
    console.log(`Product ${i}: "${productName}"`);
    
    if (productName.toLowerCase().includes('iphone')) {
      console.log(`✓ Found iPhone! Adding to cart...`);
      
      // Click Add button
      const addBtn = product.locator('button').first();
      await addBtn.click();
      
      console.log('✓ iPhone added to cart!');
      found = true;
      break;
    }
  }
  
  expect(found).toBe(true);
  
  await page.waitForTimeout(1000);
  
  // Step 3: Go to cart
  console.log('Step 5: Navigating to cart...');
  await page.click('a:has-text("Checkout")');
  
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  
  // Verify iPhone in cart
  const pageText = await page.innerText('body');
  expect(pageText.toLowerCase()).toContain('iphone');
  console.log('✓ iPhone verified in cart!');
  
  // Step 4: Checkout
  console.log('Step 6: Proceeding to checkout...');
  await page.getByRole('button', { name: 'Checkout' }).click();
  
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  
  // Verify in checkout
  const checkoutText = await page.innerText('body');
  expect(checkoutText.toLowerCase()).toContain('iphone');
  
  console.log('✓✓✓ SUCCESS! iPhone added to cart and ready for checkout!');
});
