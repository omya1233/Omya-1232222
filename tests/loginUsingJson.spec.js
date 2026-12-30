import {test,expect} from '@playwright/test'

import { LoginPage } from '../pages/loginpage';

import data from '../testdata/login.json'


//test.describe('Login', () => {
    //To group the the test cases


/** @type {LoginPage} */
//Above line used in JS=jsDoc comment [it tell akash will hold the LoginPage object and we can access the all methods from page class]
let akash
test.beforeEach(async({page})=>{

    //Create the object to access the methods from page class
   akash= new LoginPage(page)
       await akash.navigatetourl(data.url)

    //If the methods are static then we dont need create the object of the class
    //We just use classname.methodname
    
    
})

test('loginwith valid data',async()=>{
    
await akash.login(data.email,data.password)

})

