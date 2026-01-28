// impoorts
import { Page, Locator } from '@playwright/test';


// Define exported class
export class LoginPage{

    // fields

    private page: Page;
    private usernameInput: Locator;
    private passwordInput:  Locator;
    private loginButton:  Locator;
    //private errorMessage:  Locator;


    // constructors
    constructor(page: Page){
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        //this.errorMessage = page.locator('#');
    }


    // methods

    // navigate to the login page
    async load(): Promise<void>{
        await this.page.goto('https://www.saucedemo.com');
    }

    // this method is to perform login operation
    async login(username:string, password: string): Promise<void> {
       await this.usernameInput.fill(username);
       await this.passwordInput.fill(password);
       await this.loginButton.click();
    }


    // this method is to report error in login page as designed
    // async getErrorMessage(): Promise<string | null> {
    //    return this.errorMessage.textContent()
    // }


}


