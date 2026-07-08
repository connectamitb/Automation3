import { Page, Locator, expect } from '@playwright/test';

/**
 * CartPage is the adapter boundary over the SauceDemo cart page.
 */
export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  cartItem(itemName: string): Locator {
    return this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName });
  }

  async assertItemPresent(itemName: string): Promise<void> {
    await expect(this.cartItem(itemName)).toBeVisible();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
