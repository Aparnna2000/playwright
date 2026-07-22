import { Page,Locator } from "@playwright/test"

export class LoginPage{
    
page:Page
    readonly UserNameLocator:Locator;
    readonly PasswordLocator:Locator
    readonly LoginButtonLocator:Locator


    constructor(page:Page){
        this.page=page
    
    this.UserNameLocator=page.getByRole('textbox', { name: 'Username' })
    this.PasswordLocator=page.getByRole('textbox', { name: 'Password' })
    this.LoginButtonLocator=page.getByRole('button', { name: 'Login' })

}
 async gotoLoginPage()
 {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
 }
 async Login(UserName:string,Password:string)
 {
  await this.UserNameLocator.fill(UserName)
  await this.PasswordLocator.fill(Password)
  await this.LoginButtonLocator.click()


 }
 async validLogin()
 {
    await this.page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
 }
}