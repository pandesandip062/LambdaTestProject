const{test,expect}=require('@playwright/test');

test('simple form test',async({page})=>{

  const message = "Welcome to LambdaTest";

  await page.goto("https://www.testmuai.com/selenium-playground/");

  await Promise.all([
    page.waitForLoadState('domcontentloaded'),
    page.locator('text=Simple Form Demo').click()
  ]);

  const inputBox = page.getByRole('textbox', { name: 'Please enter your Message' });

  await expect(inputBox).toBeVisible();
  await inputBox.fill(message);

  const button = page.locator('#showInput');
  await expect(button).toBeVisible();
  await button.click();

  await expect(page.locator('#message')).toHaveText(message);


});