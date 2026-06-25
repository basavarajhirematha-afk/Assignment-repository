
import fs, { existsSync } from 'fs';
import { assetwebsitebtn } from '../Pages/assetwebsite.js'
import {test, expect} from '@playwright/test'

import {loginbeforeeach} from '../utils/reusablemethods.js'

test.beforeEach('login', async({page})=>
{
    await loginbeforeeach(page);
});


test('website pages',async({page})=>
{
    const web_file_path = await assetwebsitebtn(page);
    expect(fs.existsSync(web_file_path)).toBe(true);

});