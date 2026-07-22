import { Page,Locator } from "@playwright/test";

export class radio
{
  page:Page
  readonly maleRadio:Locator

  constructor(page:Page)
  {
    this.page=page
    this.maleRadio=page.getByText('Male', { exact: true })
  }
  async gotopage()
  {
    await this.page.goto('https://testautomationpractice.blogspot.com/')
  }
 async radiobuttonCheck()
 {
    await this.maleRadio.click()
 }
}