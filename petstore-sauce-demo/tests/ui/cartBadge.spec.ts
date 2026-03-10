import { test, expect } from '../../fixtures/uiFixture';

test('Cart badge updates when items are added', async ({ loginPage, inventoryPage, page }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addItemToCart('Sauce Labs Backpack');
  await inventoryPage.addItemToCart('Sauce Labs Bike Light');

  const cartBadge = page.locator('.shopping_cart_badge');

  await expect(cartBadge).toHaveText('2');
});