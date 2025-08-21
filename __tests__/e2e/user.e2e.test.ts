// User end-to-end tests
import { test, expect } from '@playwright/test';

test.describe('User Management Tests', () => {
  test('should update user profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await page.goto('/profile');
    await page.fill('input[name="name"]', 'Updated Name');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="name"]')).toHaveValue('Updated Name');
  });

  test('should view family dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await page.goto('/family-dashboard');
    await expect(page.locator('.dashboard-title')).toHaveText('Family Dashboard');
  });
});
