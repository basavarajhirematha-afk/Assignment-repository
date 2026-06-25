import { assertlibrary } from '../Pages/assetlibrary.js';
import {test, expect} from '@playwright/test'
import fs from 'fs'

import {loginbeforeeach} from '../utils/reusablemethods.js'

test.beforeEach('login', async({page})=>
{
    await loginbeforeeach(page);
});

test('Verify QR code changes based on dropdown selection', async ({ page }) => {
    const result = await assertlibrary(page);
    // Verify QR code image changes
    expect.soft(result.srcBefore).toBe(result.srcafter);
    // Verify title text
    expect(result.QR_desc).toContain('Add this personalized QR image');
    expect(result.fileName).toContain(".png");

});