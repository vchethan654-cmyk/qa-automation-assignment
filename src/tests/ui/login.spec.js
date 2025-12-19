const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const fs = require('fs');
const path = require('path');
const { log } = require('../../utils/logger');

const dataPath = path.join(process.cwd(), 'data', 'loginData.json');
const testData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

test.describe('Login UI tests (data-driven)', () => {
  for (const tc of testData) {
    test(tc.name, async ({ page }) => {
      const login = new LoginPage(page);
      log(`Starting UI test: ${tc.name}`);
      await login.goto();
      await login.login(tc.username, tc.password);

      if (tc.expected === 'secure') {
        await expect(page).toHaveURL(/secure/);
        log(`UI test passed: ${tc.name} - arrived at secure area`);
      } else {
        await expect(login.flash).toContainText(tc.expected);
        log(`UI test passed: ${tc.name} - flash message contains expected text`);
      }
    });
  }
});
