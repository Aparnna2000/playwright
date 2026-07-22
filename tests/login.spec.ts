import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';
test('LoginHappyPath', async ({ page }) => {
    
const objLoginPage=new LoginPage(page)
await objLoginPage.gotoLoginPage()
await objLoginPage.Login('Admin','admin123')
await objLoginPage.validLogin();

   
})