import path from 'node:path';

// Here we store the locators and the actions (methods) for the login page
export class LoginPage{


  /**
   * @param {import('@playwright/test').Page} page    
   * 
   */ 
 
   //Above used to the select page.getby all locators methods in JS -This is the jsdoc comment option
   //Playwright Page fixture ,Only used in JS class



  /*
  Plain JS (POJO style):
  Define the properties inside the constructor with `this`.
  `page` is the Playwright Page fixture, which provides the methods
  (goto, locator, getByRole, and so on).
  */

  constructor(page) {
    this.page = page;                    //Create  the property
   this.email=page.locator('#login_form_email')           //create the another property
    this.pass =page.locator('#login_form_passwordHash');
    this.loginButton =page.locator("[type='submit']");
    this.merchant=page.getByText('Merchant', { exact: true })
    this.onboarding=page.getByText('Onboarding', { exact: true })
    this.selectfile=page.getByText('Drag & Drop file or Browse', { exact: true })
  //this.selectfile = page.locator('input[type="file"]');
    this.submitmerchantfile=page.getByRole('button', { name: 'Submit' })


    //SIT LOcator
//   this.fileupload= page.getByText('File Upload',{exact:true})
//   this.filebutton=page.getByText('Upload File',{exact:true})
//   this.fileselection = page.getByLabel('Upload File').locator('#fileType');
// this.selectRDF = page.locator('[title="RDF"]');
//   this.clickupload=page.getByText('Click to Upload',{exact:true})
//     this.filebutton=page.getByText('Upload File',{exact:true})
//   this.submitfile=page.getByText('Submit',{exact:true})

    //this.logoutButton=page.locator('.svg[width='1em'][height='1em'][viewBox='0 0 21 22']'))
}

  // Actions (methods)
 async navigatetourl(url) {
    await this.page.goto(url)
  }

  async loginwithvaliddata(email, pass) {
    await this.email.fill(email);
    await this.pass.fill(pass);
    await this.loginButton.click();
  }

  async merchatonboarding(){
await this.merchant.click()
await this.onboarding.click()

/*
If <input type="file"> locator not present in DOM for File-Upload and present other than this
Like:- page.getByText('Drag & Drop file or Browse', { exact: true })
Then use filechooser methods as per below
*/

const filemerchant = path.join(__dirname, '../testdata/UPIMERCHANTRAWDATAISSNPC091226_5C.csv');
// 1. Start waiting for the file chooser dialog BEFORE clicking
const fileChooserPromise = this.page.waitForEvent('filechooser');
// 2. Click the "Drag & Drop file or Browse" text
await this.selectfile.click();
// 3. Catch the file chooser and attach your CSV file
const fileChooser = await fileChooserPromise;
await fileChooser.setFiles(filemerchant);
// 4. Submit
await this.submitmerchantfile.click();

/*
If <input type="file"> not present in DOM then first try with this if not worked then 
use Filchooser option as per above
*/

// const filemerchant=path.join(__dirname,'../testdata/UPIMERCHANTRAWDATAISSNPC091226_5C.csv')
// //Here we join file with tests folder from Testdata to drop the file from actual server
// await this.selectfile.setInputFiles(filemerchant)
// await this.submitmerchantfile.click()
  }
}
