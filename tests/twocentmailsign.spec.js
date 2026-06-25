import fs, { existsSync } from 'fs';
import { emailsign } from '../Pages/assertemailsign.js'
import {test, expect} from '@playwright/test'

import {loginbeforeeach} from '../utils/reusablemethods.js'

test.beforeEach('login', async({page})=>
{
    await loginbeforeeach(page);
});

test('mail signature pages',async({page})=>
{
    const mail_file_path = await emailsign(page);
    expect(fs.existsSync(mail_file_path.file_path)).toBe(true);
    console.log(mail_file_path.mail_page_header);
    console.log(mail_file_path.feed_back_url);
});