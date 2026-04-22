import { Page, Locator, expect, test } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productTable: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Updated with discovered selectors
    this.productTable = page.locator('table.mat-table');
    this.searchInput = page.locator('input[formcontrolname="filterProductName"]');
    this.searchButton = page.locator('button', { hasText: 'search' }).first();
  }

  async verifyProductsLoaded() {
    await test.step('Verify Products page loaded', async () => {
      await expect(this.productTable).toBeVisible({ timeout: 10000 });
    });
  }

  async searchProduct(productName: string) {
    await test.step(`Search for product: ${productName}`, async () => {
      await this.searchInput.fill(productName);
      await this.searchButton.click();
      await this.page.waitForTimeout(1000); // Wait for table refresh
    });
  }
}
