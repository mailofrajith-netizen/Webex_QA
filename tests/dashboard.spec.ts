import { test, expect } from '../fixtures/base.fixture';

test.describe('Dashboard Module', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login();
  });

  test('should load the dashboard and verify header statistics', async ({ dashboardPage }) => {
    await dashboardPage.verifyDashboardLoaded();
    // Headers observed dynamically: Tickets, Products, Users, Tickets to Products, etc.
    await expect(dashboardPage.dashboardHeader).toBeVisible(); 
  });

  test('should navigate to Products page from Dashboard', async ({ dashboardPage, productsPage }) => {
    await dashboardPage.navigateToProducts();
    await productsPage.verifyProductsLoaded();
  });

  test('should perform logout successfully', async ({ dashboardPage, loginPage }) => {
    await dashboardPage.verifyDashboardLoaded();
    await dashboardPage.performLogout();
    await loginPage.verifyLoginScreenIsVisible();
  });
});
