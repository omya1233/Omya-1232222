import{test,expect} from '@playwright/test'
test('login',async({page})=>{

    await page.goto('https://www.rapidtables.com/convert/number/ascii-to-hex.html')
    await page.locator('#txt').type('cjdskgks')
// await page.locator([value='utf-8']).click()
                
})