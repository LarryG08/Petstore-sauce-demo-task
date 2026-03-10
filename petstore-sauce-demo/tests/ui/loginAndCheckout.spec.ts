import { test, expect } from '../../fixtures/uiFixture';

test('Login and checkout flow', async ({ loginPage, inventoryPage, cartPage, page }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addItemToCart('Sauce Labs Backpack');
  await page.click('.shopping_cart_link');

  await cartPage.goToCheckout(); // ← call the function

  await expect(page).toHaveURL(/checkout-step-one/);
});