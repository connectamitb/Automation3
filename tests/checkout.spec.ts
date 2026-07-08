import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { USERS, PASSWORD } from '../test-data/users';
import { CHECKOUT_ITEM, CHECKOUT_INFO, CHECKOUT_COMPLETE_HEADER } from '../test-data/checkout';

test.describe('SauceDemo checkout', () => {
  test('standard user completes checkout for a single item', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard, PASSWORD);
    await inventoryPage.assertLoaded();

    await inventoryPage.addItemToCart(CHECKOUT_ITEM.id);
    await inventoryPage.goToCart();
    await cartPage.assertItemPresent(CHECKOUT_ITEM.name);

    await cartPage.checkout();
    await checkoutPage.fillInformation(
      CHECKOUT_INFO.firstName,
      CHECKOUT_INFO.lastName,
      CHECKOUT_INFO.postalCode,
    );
    await checkoutPage.finish();

    expect(await checkoutPage.getCompleteHeaderText()).toBe(CHECKOUT_COMPLETE_HEADER);
  });
});
