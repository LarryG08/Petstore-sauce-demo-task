import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addItemToCart(itemName: string) {
    const item = this.page.locator('.inventory_item').filter({
      hasText: itemName
    });

    await item.getByRole('button', { name: 'Add to cart' }).click();
  }
}