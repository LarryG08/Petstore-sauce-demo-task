import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  checkoutButton = this.page.locator('#checkout');
  cartItems = this.page.locator('.cart_item');

  async goToCheckout() {
    await this.checkoutButton.click();
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }
}