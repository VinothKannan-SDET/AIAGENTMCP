import { test, expect } from '@playwright/test';

test('E-commerce: Find and Add iPhone to Cart', async ({ page }) => {
  // Step 1: Navigate and login
  console.log('\n=== STEP 1: LOGIN ===');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input#username', 'rahulshettyacademy');
  await page.fill('input#password', 'Learning@830$3mK2');
  await page.click('#signInBtn');
  
  // Wait for page to fully load
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  console.log('✓ Login complete');
  
  // Step 2: Search for iPhone and add to cart
  console.log('\n=== STEP 2: FIND IPHONE ===');
  
  // Get page content to search
  const pageHTML = await page.content();
  console.log('Page HTML length:', pageHTML.length);
  
  // Check if iphone exists in HTML
  if (pageHTML.toLowerCase().includes('iphone')) {
    console.log('✓ iPhone found in page HTML');
  } else {
    console.log('✗ iPhone NOT found in page HTML');
  }
  
  // Get all app-product elements
  const productLocator = page.locator('app-product');
  const productCount = await productLocator.count();
  console.log(`Found ${productCount} app-product elements`);
  
  // Loop through each product
  for (let i = 0; i < productCount; i++) {
    const product = productLocator.nth(i);
    
    // Get product element HTML
    const productHTML = await product.innerText();
    console.log(`\nProduct ${i}:`, productHTML.substring(0, 100));
    
    // Check if this product contains "iphone"
    if (productHTML.toLowerCase().includes('iphone')) {
      console.log(`✓✓✓ FOUND IPHONE AT INDEX ${i}`);
      
      // Click Add button
      const button = product.locator('button').first();
      const buttonText = await button.innerText();
      console.log(`Clicking button: "${buttonText}"`);
      
      await button.click();
      console.log('✓ Button clicked!');
      
      // Wait for cart update
      await page.waitForTimeout(1500);
      
      // Step 3: Navigate to cart
      console.log('\n=== STEP 3: GO TO CART ===');
      await page.click('a:has-text("Checkout")');
      
      await page.waitForLoadState('networkidle');
      console.log('✓ Navigated to cart');
      
      // Step 4: Verify in cart
      console.log('\n=== STEP 4: VERIFY IN CART ===');
      const cartHTML = await page.content();
      if (cartHTML.toLowerCase().includes('iphone')) {
        console.log('✓✓ IPHONE VERIFIED IN CART');
      } else {
        console.log('✗ IPHONE NOT IN CART');
      }
      
      // Step 5: Go to checkout
      console.log('\n=== STEP 5: CHECKOUT ===');
      const checkoutBtn = page.locator('button:has-text("Checkout")');
      const isVisible = await checkoutBtn.isVisible();
      console.log('Checkout button visible:', isVisible);
      
      if (isVisible) {
        await checkoutBtn.click();
        await page.waitForLoadState('networkidle');
        
        const checkoutHTML = await page.content();
        if (checkoutHTML.toLowerCase().includes('iphone')) {
          console.log('✓✓✓ SUCCESS! IPHONE IN CHECKOUT!');
        }
      }
      
      return; // Exit after adding iPhone
    }
  }
  
  // If we get here, iPhone wasn't found
  console.log('\n✗✗✗ ERROR: iPhone was not found in any product');
  throw new Error('iPhone product not found');
});
