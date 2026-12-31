/*Automated below mentioned scenario / use relative xpath
1. Navigate to https://katalon-demo-cura.herokuapp.com/
2. Click Make Appointment
3. Enter Username and Password by reading from Demo Account
4. Click Login
5. Validate “Make Appointment“ heading is displayed */

import { test, expect, Locator } from '@playwright/test';

test('Verify the Make Appointment heading in the Katalon Cura ', async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.locator('//a[@id="btn-make-appointment"]').click();
    await page.locator('//input[@id="txt-username"]').fill("John Doe");
    await page.locator('//input[@id="txt-password"]').fill("ThisIsNotAPassword");
    await page.locator('//button[@id="btn-login"]').click();
    await page.waitForTimeout(3000);
    let heading_element_Appointment_Page = page.locator('//h2[text()="Make Appointment"]');
    let heading_text = await heading_element_Appointment_Page.innerText();
    console.log(heading_text);
    await expect(heading_element_Appointment_Page).toContainText("Make Appointment");

});