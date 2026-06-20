import { test, expect } from '@playwright/test';

test('E-commerce: Login and Add iPhone to Cart', async ({ page }) => {
  // Navigate and login
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input#username', 'rahulshettyacademy');
  await page.fill('input#password', 'Learning@830$3mK2');
  await page.click('#signInBtn');
  
  // Wait for products page
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  // Find iPhone using text content search
  const iphoneHeading = page.locator('h4:has-text("iphone X")');
  await iphoneHeading.waitFor({ state: 'visible' });
  expect(iphoneHeading).toBeVisible();
  
  // Find the parent product container and click Add button
  const iphoneProduct = iphoneHeading.locator('..').locator('..').locator('..');
  const addButton = iphoneProduct.locator('button').first();
  await addButton.click();
  console.log('✓ Added iPhone X to cart');
  
  await page.waitForTimeout(1500);
  
  // Go to cart/checkout page
  await page.click('a:has-text("Checkout")');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  // Wait for product to load on cart page
  // Product details appear in a table/card format
  const productLocator = page.locator('text=/iphone/i');
  await productLocator.waitFor({ state: 'visible', timeout: 10000 });
  console.log('✓ iPhone verified in cart');
  
  // Now get the text to confirm
  const cartPageText = await page.innerText('body');
  expect(cartPageText.toLowerCase()).toContain('iphone');
  console.log('✓✓✓ SUCCESS: iPhone added to cart and visible in checkout!');
  
  // Optional: If checkout form button exists, verify it's there too
  try {
    const checkoutFormBtn = page.locator('button:has-text("Checkout")');
    await checkoutFormBtn.waitFor({ state: 'visible', timeout: 3000 });
    console.log('✓ Checkout button available for purchase');
  } catch {
    // Checkout button not visible, but cart verification passed
    console.log('✓ Product successfully added to cart');
  }
});
