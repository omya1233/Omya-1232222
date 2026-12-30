
/*
Handling multiple tabs and windows

Window or tabs handling comes under the pop event in PL

*/

import{test,expect} from '@playwright/test'

test('tabs',async({page})=>{

await page.goto("https://demo.automationtesting.in/Windows.html")

const popUpPage= page.waitForEvent('popup')
//above line used only to store the promise

//to perfrom the generation of the new tab

await page.getByRole('button',{name:'click'}).click(); 

//with the help of the promise ,we need to create the new page

const newPage= await popUpPage

//Perform the opertion on new page
await newPage.locator('#navbarDropdown').click()
await page.waitForTimeout(3000)

//Below used to go back to the previous window
await page.bringToFront()
await page.getByText('WebTable').click()

})