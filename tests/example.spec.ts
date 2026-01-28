import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Sauce Demo E2E: Login -> add to cart -> checkout -> complete', async ({ page }) => {
  
  const loginPage = new LoginPage(page);

  loginPage.load(); // load the test environment
  loginPage.login('standard_user', 'secret_sauce');
   sleep(100);
  
  // verify page
  await expect(page).toHaveURL(/inventory\.html/);

  // adding to cart


});


function sleep(arg0: number) {
  throw new Error('Function not implemented.');
}

