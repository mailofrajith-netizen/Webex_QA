import { Page, Locator, expect, test } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator; // Placeholder for error messages if needed

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input#Email');
    this.passwordInput = page.locator('input#Password');
    this.loginButton = page.locator('button.login-button');
    this.errorMessage = page.locator('.message-error'); 
  }

  async navigate() {
    await test.step('Navigate to Login Page', async () => {
      await this.page.goto('/login');
    });
  }

  async login(email?: string, password?: string) {
    await test.step(`Login with user credentials`, async () => {
      const userEmail = email || process.env.USER_EMAIL || '';
      const userPass = password || process.env.USER_PASSWORD || '';
      
      await this.emailInput.fill(userEmail);
      await this.passwordInput.fill(userPass);
      await this.loginButton.click();
    });
  }

  async verifyLoginScreenIsVisible() {
    await test.step('Verify Login Screen is visible', async () => {
      await expect(this.emailInput).toBeVisible();
      await expect(this.loginButton).toBeVisible();
    });
  }
}
