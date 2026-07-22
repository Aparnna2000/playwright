import { test, expect } from '@playwright/test';
import { dropdownlist } from '../pages/dropdown';
test('select country',async ({page}) => {
    const objdropdown=new dropdownlist(page)
    objdropdown.dropdownselect('Canada')

}) 