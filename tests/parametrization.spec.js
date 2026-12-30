// Test Parametarization or Data driven testing:: 


/*
Performing the action with the different sets of data 
 
Login Page: 
Login scenario can be validated with the help of different combinations of data 


    Valid UN Valid PW
    invalid UN , Invalid PW
    valid PW, invalid UN
    Invalid PW Invalid UN
    Both are empty 


*/




import {test,expect} from '@playwright/test'


const Login_url = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'


// create the different sets of data in the file with form of the Array


const testdata = [
    {
        name:'Valid credentails',
        username:'Admin',
        password:'admin123',
        expectedError: null
    },
    {
        name:'InValid username',
        username:'cbvsdfgsb',
        password:'Password123',
        expectedError: 'Invalid credentials'


    },
    {
        name:'InValid password',
        username:'student',
        password:'fdsgbvsdb',
        expectedError: 'Invalid credentials'
    },
    {
        name:'Both Invalid',
        username:'afavadv',
        password:'fdsgbvsdb',
        expectedError: 'Invalid credentials'
    },
    {
        name:'Empty username',
        username:'',
        password:'fdsgbvsdb',
        expectedError: null
    },
]



for(let data of testdata){
test(`Login check: ${data.name}`, async ({ page }) => {


await page.goto(Login_url)
await page.getByPlaceholder('Username').fill(data.username)
await page.waitForTimeout(2000)
await page.getByPlaceholder('password').fill(data.password)
await page.waitForTimeout(2000)
await page.getByRole('button' ,{name:' Login '}).click()
await page.waitForTimeout(2000)


    if(data.expectedError){
        await expect(page).toHaveURL(Login_url)
        await expect(page.getByText('Invalid credentials')).toBeVisible()
        await expect(page.getByText('Invalid credentials')).toHaveText(data.expectedError)
    
    }
})
}