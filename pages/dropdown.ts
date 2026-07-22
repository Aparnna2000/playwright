import { Page,Locator } from "@playwright/test";
export class dropdownlist
{
 page:Page
 readonly dropdownLoacator:Locator
 constructor(page:Page)
 {
    this.page=page
    this.dropdownLoacator=page.locator('#country')

 }
 async gotopage()
  {
    await this.page.goto('https://testautomationpractice.blogspot.com/')
  }
 async dropdownselect(countryName:string)
 {
  await this.dropdownLoacator.selectOption(countryName)
 }
}