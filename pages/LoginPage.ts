import { Page, Locator, expect } from '@playwright/test';

/**
 * LoginPage is the adapter boundary over the SauceDemo login UI.
 * Tests describe behavior; this class owns selectors, actions, and waits.
 */
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.error = page.locator('[data-test="error"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/');
    await expect(this.loginButton).toBeVisible();
  }

  async login(user: string, pass: string): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  async getErrorMessage(): Promise<string> {
    await expect(this.error).toBeVisible();
    return (await this.error.textContent())?.trim() ?? '';
  }
}
