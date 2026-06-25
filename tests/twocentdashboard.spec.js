import {test, expect} from '@playwright/test'
import { verifydashboard } from '../Pages/dashboard.js'
import {loginbeforeeach} from '../utils/reusablemethods.js'

test.beforeEach('login', async({page})=>
{
    await loginbeforeeach(page);
});

test('dashboard', async({page})=>
{
    const business_name=await verifydashboard(page);
    expect(business_name).toContain("ABC corporationBangalore");

});