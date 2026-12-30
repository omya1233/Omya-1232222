import { Page, Locator } from '@playwright/test';

export class LoggedinPage {
  // 1. Define the properties with type annotations
   page: Page;
  username: Locator;
  password: Locator;
  loginButton: Locator;

  // 2. Use the constructor to assign all the properties
  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  // 3. Write the methods
  async goto(url:string){
    await this.page.goto(url);
  }

  async login(user: string, pass: string){
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
