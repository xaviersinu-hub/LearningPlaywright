// Import the test runner and the assertion function from Playwright
import { test, expect } from '@playwright/test';

// Negative test case: an invalid email must show an error message
test('shows an error for an invalid business email', async ({ page }) => {
  // Step 1: Open the Wingify free trial page
  await page.goto('https://wingify.com/free-trial/');

  // Step 2: Enter an invalid email (no "@" or domain), located by its ID
  await page.locator('#free-trial-step1-email').fill('abc');

  // Step 3: Accept the Privacy Policy and Terms (mandatory checkbox)
  await page.getByRole('checkbox', { name: /privacy policy/i }).first().check();

  // Step 4: Submit the form
  await page.getByRole('button', { name: 'Create a Free Trial Account' }).click();

  // Step 5: Verify that the error message is displayed
  await expect(
    page.getByText('The email address you entered is incorrect.')
  ).toBeVisible();
});

/*====================================
// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.

import { test, expect, Locator } from '@playwright/test';

test('login page verification error message', async ({ page }) => {
  await page.goto('https://app.wingify.com');
  const userName:Locator = page.locator('#login-username');
  await userName.fill("abc@gmail.com");

  const passWord:Locator = page.locator('#login-password');
  await passWord.fill("123");

  const signUp:Locator = page.locator('#js-login-btn')
  await signUp.click();
  await page.locator('#js-notification-box-msg').waitFor();
  const errorMessage:Locator = page.locator('#js-notification-box-msg');
  const message = await errorMessage.innerText();
  console.log(message);

  await expect(errorMessage).toContainText("Your email, password, IP address or location did not match");
   if (message.trim() === 'Your email, password, IP address or location did not match') {
        console.log('Test Passed: Error message matched');
    } else {
        console.log('Test Failed: Error message did not match');
    }

}); */
