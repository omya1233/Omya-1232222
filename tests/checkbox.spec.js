

//Insert the data into the checkbox
import{test,expect} from '@playwright/test'
test('checkbox1' ,async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form')
await expect(page).toHaveURL('https://demoqa.com/automation-practice-form')
const visible=await page.getByPlaceholder('First Name').fill('Akash')
await expect(visible).toBeVisible()
})

//Find the element where radion button is present for that used getbyrole locator

test("radio button selection",async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form')


    const radio= await page.getByRole('radio',{name:'Female'})
    await expect(radio).toBeEnabled()
    //Scrolling on the page wiil be automatically done by the PL

    //If we want to perform the scrolling on the page manully
   await radio.scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)
    await radio.click()
     await page.waitForTimeout(3000)
})


test('Checkbox',async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form')
 const checkboxselection= page.getByRole('checkbox',{name:'Sports'})
   checkboxselection.scrollIntoViewIfNeeded()

   await page.waitForTimeout(3000)
   checkboxselection.click()
   //Below is the soft assertion
   await expect.soft(checkboxselection).toBeEnabled()
   await page.waitForTimeout(2000)
   checkboxselection.click()
      //Below is the hard assertion
   await expect(checkboxselection).toBeEnabled()
})


/* Hard  Assertion-await expect(page).toBeChecked=Here If assertion getting failed then
 further excution  is stopped


 Soft Assertion-await expect.soft(page).toBeChecked=Here If assertion getting failed then
 further excution  is continue

 */