import {test, expect} from '@playwright/test'; 


//we can paly the video and capture code 
// npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('admin');
  await page.locator('[data-test="username"]').click();
  await page.getByRole('heading', { name: 'TTACart' }).click();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('password');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
  await page.locator('[data-test="error"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
  await page.locator('[data-test="login-button"]').click();
});