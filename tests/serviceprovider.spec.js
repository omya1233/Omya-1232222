

import{test,expect} from '@playwright/test'

import { LoginPage } from '../pages/loginpage'

import { ExcelUtils } from '../utils/excelutils'

import { ServiceProvider } from '../pages/serviceprovider'

import path from 'path';



/** @type {LoginPage} */
let omi;
//Above used to fetch the methods from particular class with the jsdoc comment
/** @type {ServiceProvider} */
let akki;

const filepath = path.join(__dirname, '../testdata/Excel.xlsx');

// One call per sheet. The names must match the tab names exactly.

const loginRow = ExcelUtils.getExcelData(filepath, 'Login')[0];
//Here we used =classname.methodname[Due to method is static]

const spRow    = ExcelUtils.getExcelData(filepath, 'ServiceProvider')[0];

console.log('LOGIN ROW:', loginRow);
console.log('SP ROW:', spRow);

test.beforeEach(async({page}) =>{
omi=new LoginPage(page)
akki=new ServiceProvider(page)
await omi.navigatetourl(loginRow.url)

});

test('login with valid dada',async () =>{
await omi.loginwithvaliddata(loginRow.email,loginRow.pass)
await akki.selectsp()
  await akki.addServiceProvidrer( spRow.legalName,spRow.displayName,
    spRow.addressLine1,spRow.addressLine2,
    spRow.postalCode,spRow.constitutionType,spRow.legalId1,spRow.legalId2,
    spRow.website,spRow.primaryName,spRow.primaryMobile,spRow.primaryEmail
  

  )}

)


