import { test, expect } from '@playwright/test';
import { ExcelUtils } from '../utils/excelutils';
import { LoginPage } from '../pages/loginpage';
import path from 'node:path';


let akash;
const filepath = path.join(__dirname, '../testdata/Excel.xlsx');
const sheetname = 'Login';


//Fetch the data from excel so used classname.method name due to static class

const row = ExcelUtils.getExcelData(filepath, sheetname);
const rows = row[0];

test.beforeEach(async ({page}) => {
  // Create the object to access the methods from page class
  akash = new LoginPage(page);
  await akash.navigatetourl(rows.url);
});


test('login with excel data', async () => {
  // Replace 'login' with the exact login method name from your LoginPage class
  await akash.loginwithvaliddata(rows.username, rows.password);
  await akash.merchatonboarding()

})