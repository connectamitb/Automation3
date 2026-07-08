import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS, PASSWORD, ERRORS } from '../test-data/users';

test.describe('SauceDemo login', () => {
  test('locked-out user cannot log in and sees an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(USERS.lockedOut, PASSWORD);

    expect(await loginPage.getErrorMessage()).toBe(ERRORS.lockedOut);
  });

  test('standard user logs in and reaches the inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });
});
