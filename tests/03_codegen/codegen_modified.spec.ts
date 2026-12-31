import { test, expect } from '@playwright/test';

/*test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/'); */
  test('TTACart - Valid Login, Logout and Invalid Login', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  //1.valid login
 // await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  //await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('tta_secret');
  await page.locator('[data-test="login-button"]').click();
  // 2. Assertion 1 - check whether the login is successful or not
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  //3.logout
  await page.locator('[data-test="open-menu"]').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  //4. Assertion 2: check whether the logout is successful or not
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  //5. invalid login
  //await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('sdfds');
  //await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('sdfsd');
  await page.locator('[data-test="login-button"]').click();
    //6. Assertion 3: check whether the invalid login is successful or not ( Erorr should be "Epic sadface: Username and password do not match any user in this service")
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});