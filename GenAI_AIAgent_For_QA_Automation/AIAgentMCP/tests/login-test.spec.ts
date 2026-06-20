import { test } from '@playwright/test';

test('E-commerce Login Test', async ({ page }) => {
  console.log('Starting test...');
  
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log('Navigated to login page');

  // Fill in login credentials
  const usernameInput = page.locator('input#username');
  const passwordInput = page.locator('input#password');
  
  await usernameInput.fill('rahulshettyacademy');
  console.log('Username filled');
  
  await passwordInput.fill('Learning@830$3mK2');
  console.log('Password filled');

  // Click on the Sign In button
  await page.locator('#signInBtn').click();
  console.log('Sign In button clicked');

  // Wait for the products page to load
  await page.waitForLoadState('networkidle');
  console.log('Page loaded');

  // Get page title
  const pageTitle = await page.title();
  console.log('Current page title:', pageTitle);

  // Check if we got an error message
  const errorElement = page.locator('.alert-danger, .error');
  const errorCount = await errorElement.count();
  console.log('Error elements found:', errorCount);

  if (errorCount > 0) {
    const errorText = await errorElement.first().innerText();
    console.log('Error message:', errorText);
    throw new Error('Login failed: ' + errorText);
  }

  // Try to find products
  const productCards = page.locator('.productContainer .card, app-product');
  const cardCount = await productCards.count();
  console.log('Product cards found:', cardCount);

  if (cardCount === 0) {
    // Try alternative selectors
    const allCards = page.locator('div.card, app-product, [class*="product"]');
    console.log('Alternative cards found:', await allCards.count());
  }

  console.log('Test completed successfully');
});
