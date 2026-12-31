/*Navigate to URL: https://app.thetestingacademy.com/playwright/multiple_element_filter

Fill Email Address and Password and click on Login to Practice Account
Identify the elements using CSS selector.*/
import { test, expect, Locator } from '@playwright/test';

test('verify the login functionality in the testing cademy website', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    await page.locator('input[id = "email"]').fill('xaviersinu@gmail.com');
    await page.locator('input[id = "password"]').fill('123456');
    await page.locator('button[type ="submit"]').click();
    await page.waitForTimeout(3000);
});