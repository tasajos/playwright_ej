import {test, expect} from '@playwright/test';

test ('ejercicio1', async  ({page}) => {

    await page.goto ('https://unicen.edu.bo');
    await expect (page). toHaveTitle("UNICEN, Universidad Central | Bolivia");



});

test ('Ejercicio2', async ({page}) => {
 await page.goto('https://unicen.edu.bo');
await expect(page.locator('body')).toContainText("SIIA");


})