export async function closeOnboardingPopup(page)
{
    const closeBtn = page.locator("//button[@aria-label='Close tooltip']");

    if (await closeBtn.isVisible()) 
    {
        await closeBtn.click();
    }
}


import { Login } from "../Pages/login";
import {test, expect} from '@playwright/test'
import { getLoginData } from '../utils/testdata.js'


export async function loginbeforeeach(page) 
{
    const login_cred = await getLoginData();
    await Login(page, login_cred);
    
}