import { test, expect } from '@playwright/test';

test('complete family app workflow', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // User registration
  await page.click('text=Register');
  await page.fill('input[name="name"]', 'Test User');
  await page.fill('input[name="email"]', 'testuser@example.com');
  await page.fill('input[name="password"]', 'Password123');
  await page.click('text=Submit');

  // Verify registration success
  await expect(page).toHaveURL('http://localhost:3000/dashboard');

  // Create new family
  await page.click('text=Create Family');
  await page.fill('input[name="familyName"]', 'Test Family');
  await page.click('text=Save');

  // Verify family creation
  const familyName = await page.locator('.family-name').innerText();
  expect(familyName).toBe('Test Family');
});