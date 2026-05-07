const { test, expect } = require('@playwright/test');

test('slider form test', async ({ page }) => {

  await page.goto("https://www.testmuai.com/selenium-playground/");   

  await Promise.all([
    page.waitForLoadState('domcontentloaded'),
    page.click('text=Drag & Drop Sliders')
  ]);

  const slider = page.locator('input[type="range"]').nth(2);

  await slider.focus();

  
  await slider.fill('95');

  await expect(page.locator('#rangeSuccess')).toHaveText('95');

});