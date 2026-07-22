import { test,expect} from "@playwright/test";

import { radio} from "../pages/radiobutton";

test('validate radio buttion',async ({page}) => {
const objradio=new radio(page);
await objradio.gotopage()
await expect(objradio.maleRadio).toBeVisible()
await expect(objradio.maleRadio).not.toBeChecked()
await objradio.radiobuttonCheck()
const value:Boolean=await objradio.maleRadio.isChecked()
expect(console.log(value)).toBe(true);



})