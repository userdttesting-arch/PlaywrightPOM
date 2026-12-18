
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM Login Tests', () => {

    test('Valid login @smoke', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateTo('/web/index.php/auth/login');

        await loginPage.login('Admin', 'admin123');

        await expect(loginPage.dashboardHeader).toBeVisible();

    });

});