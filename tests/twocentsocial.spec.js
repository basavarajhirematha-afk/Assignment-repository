import { socialpost } from '../Pages/socialpost.js'
import {test, expect} from '@playwright/test'

import {loginbeforeeach} from '../utils/reusablemethods.js'

test.beforeEach('login', async({page})=>
{
    await loginbeforeeach(page);
});


test('social post announcment check', async ({page})=>
{
    const result = await socialpost(page);
    expect(result.imgSize).toContain("10MB");
    expect(result.image_uploaded).toContain("Image Uploaded");

});