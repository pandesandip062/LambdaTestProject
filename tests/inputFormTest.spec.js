const{test,expect}=require('@playwright/test');

test('input form test',async({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/");
    await page.click('text=Input Form Submit');

   await page.getByRole('button',{name:'Submit'}).click();
   const validationMessage=await page.locator('#name').evaluate(el=>el.validationMessage);
   expect(validationMessage).toBe('Please fill out this field.');

   const password = "Password1234";

   await page.fill('#name', 'Sandip Pande');
   await page.fill("xpath=//input[@id='inputEmail4']", 'sandip.pande@testmuai.com');
   await page.getByPlaceholder('Password').fill(password);
   await page.fill('#company', 'LambdaTest');
   await page.fill('#websitename', 'www.sandippande.com');
   await page.selectOption('select[name="country"]', {label:'India'});
   await page.fill('#inputCity', 'Pune');
   await page.fill('#inputAddress1', '123 Main Street');
   await page.fill('#inputAddress2', 'Apt 4B');
   await page.fill('#inputState', 'Maharashtra');
   await page.fill('#inputZip', '411001');

   await page.getByRole('button',{name:'Submit'}).click();

   const successMessage=await page.locator('.success-msg').textContent();
   expect(successMessage).toBe('Thanks for contacting us, we will get back to you shortly.');





});