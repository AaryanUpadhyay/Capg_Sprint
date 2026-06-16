import {test} from "../../Fixture/APIHandler.fixture";
import {expect} from "@playwright/test";
import env from '../../testdata/env.json';

test('Get All the List of Accounts of the Customer', async ({customerId, request}) => {
    const startTime = Date.now();
    let r1 = await request.get(`${env.baseurl}/customers/${customerId}/accounts`,{ headers: { 'Content-Type': 'application/json',"Accept": "application/json" } });
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    console.log(`Response Time: ${responseTime} ms`);
    expect(responseTime).toBeLessThan(2000);// Performance Testing
    let body = await r1.json();
    console.log(body);
    expect(r1.status()).toBe(200);
    const accountId1 = body[0].id;
    console.log('Account ID 1:', accountId1);
});
