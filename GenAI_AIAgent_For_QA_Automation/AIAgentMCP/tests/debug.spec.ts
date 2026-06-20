import { test } from '@playwright/test';

test('Debug - Check page structure', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Login
  await page.locator('input#username').fill('rahulshettyacademy');
  await page.locator('input#password').fill('Learning@830$3mK2');
  await page.locator('#signInBtn').click();
  
  // Wait for products
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Debug: Log all product elements
  const products = page.locator('app-product');
  const productCount = await products.count();
  console.log('=== PRODUCTS COUNT:', productCount);
  
  for (let i = 0; i < productCount; i++) {
    const product = products.nth(i);
    const h4 = product.locator('h4');
    const h4Count = await h4.count();
    const h4Text = await h4.innerText().catch(e => `ERROR: ${e.message}`);
    const h4Visible = await h4.isVisible().catch(e => `ERROR: ${e.message}`);
    
    console.log(`Product ${i}:`);
    console.log(`  H4 count: ${h4Count}`);
    console.log(`  H4 visible: ${h4Visible}`);
    console.log(`  H4 text: "${h4Text}"`);
    console.log(`  Full text: "${await product.innerText().catch(e => e.message)}"`);
    console.log('---');
  }
  
  // Debug: Get all buttons on first product
  if (productCount > 0) {
    const firstProduct = products.nth(0);
    const buttons = firstProduct.locator('button');
    const buttonCount = await buttons.count();
    console.log('=== BUTTONS IN FIRST PRODUCT:', buttonCount);
    
    for (let i = 0; i < buttonCount; i++) {
      const btn = buttons.nth(i);
      const btnText = await btn.innerText().catch(e => e.message);
      const btnVisible = await btn.isVisible().catch(e => e.message);
      console.log(`Button ${i}: text="${btnText}", visible=${btnVisible}`);
    }
  }
});
