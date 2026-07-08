import { Page, Locator, expect } from '@playwright/test';

/**
 * InventoryPage is the adapter boundary over the SauceDemo products page.
 * Owns product selectors and cart-navigation actions.
 */
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  async addItemToCart(itemId: string): Promise<void> {
    await this.page.locator(`[data-test="add-to-cart-${itemId}"]`).click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }
}
