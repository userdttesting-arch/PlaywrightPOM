
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly dashboardHeader: Locator;

    constructor(page: Page) {

        super(page);

        this.username = page.locator('input[name="username"]');

        this.password = page.locator('input[name="password"]');

        this.loginButton = page.locator('button[type="submit"]');

        this.dashboardHeader = page.locator('.oxd-userdropdown-name');
    }

    async enterUsername(user: string) {
        await this.username.fill(user);
    }

    async enterPassword(pass: string) {
        await this.password.fill(pass);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(user: string, pass: string) {

        await this.enterUsername(user);

        await this.enterPassword(pass);

        await this.clickLogin();
    }

}