# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\TS-E2E01.spec.ts >> E2E Test: Create Account and Transfer Funds using UI & Verify Data via API
- Location: tests\E2E\TS-E2E01.spec.ts:9:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Open New Account', { exact: true })

```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class CheckingPage {
  4  |     readonly page: Page;
  5  |     accountBtn: Locator;
  6  |     accountType: Locator;
  7  |     fromAccount: Locator;
  8  |     OpenNewAccountBtn: Locator;
  9  |     constructor(page: Page) {
  10 |         this.page = page;
  11 |         this.accountBtn = page.getByText('Open New Account', { exact: true });
  12 |         this.accountType = page.locator('select[id="type"]');
  13 |         this.fromAccount = page.locator('#fromAccountId');
  14 |         this.OpenNewAccountBtn = page.locator('input[class="button"]');
  15 |     }
  16 |     async navigateToAccountPage() {
> 17 |         await this.accountBtn.click();
     |                               ^ Error: locator.click: Target page, context or browser has been closed
  18 |     }
  19 |     async openNewAccount() {
  20 |         await this.accountType.selectOption('0');
  21 |         await this.OpenNewAccountBtn.click();
  22 |         await this.page.waitForLoadState('networkidle');
  23 |     }
  24 | 
  25 |     async verifyAccountCreation() {
  26 |         await expect(this.page.getByText('Congratulations, your account is now open.')).toBeVisible();
  27 |     }
  28 | 
  29 | }
```