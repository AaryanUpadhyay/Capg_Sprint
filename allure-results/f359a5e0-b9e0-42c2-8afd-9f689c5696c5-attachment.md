# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\TS-AccountId.spec.ts >> Get Account Details with random Ids
- Location: tests\APITesting\TS-AccountId.spec.ts:18:5

# Error details

```
SyntaxError: Unexpected token 'C', "Could not "... is not valid JSON
```

# Test source

```ts
  1  | import {test} from "../../Fixture/APIHandler.fixture";
  2  | import {expect} from "@playwright/test";
  3  | import env from '../../testdata/env.json';
  4  | import ApiData from '../../utils/AIDUtil'
  5  | 
  6  | test('Get Account Details from ID', async ({customerId, request}) => {
  7  |     let apiData = new ApiData();
  8  |     const AccountList = await apiData.getAccountId(request, customerId)
  9  |     const accountId = AccountList[0].id;
  10 |     console.log('Retrieved Account ID:', accountId);
  11 |     let r1 = await request.get(`${env.baseurl}/accounts/${accountId}`,{ headers: { 'Content-Type': 'application/json',"Accept": "application/json" } });
  12 |     let body = await r1.json();
  13 |     console.log(body);
  14 |     expect(r1.status()).toBe(200);
  15 |     expect(body.customerId).toBe(customerId);
  16 | });
  17 | 
  18 | test('Get Account Details with random Ids', async ({customerId, request}) => {
  19 |     let r1 = await request.get(`${env.baseurl}/accounts/1`,{ headers: { 'Content-Type': 'application/json',"Accept": "application/json" } });
> 20 |     let body = await r1.json();
     |                ^ SyntaxError: Unexpected token 'C', "Could not "... is not valid JSON
  21 |     console.log(body);
  22 | });
```