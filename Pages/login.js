/**
 * @param {import('@playwright/test').Page} page
 */
import 'dotenv/config'

export async function Login(page, login_cred)
{
    await page.addInitScript(function ()
    {
        localStorage.setItem('offers_nav_tooltip_dismissed', 'true');
        localStorage.setItem('offers_section_tooltip_dismissed', 'true');
        localStorage.setItem('offers_tooltip_dismissed', 'true');
        localStorage.setItem('onboard_screens_opened', 'true');
        localStorage.setItem('staff_nav_tooltip_dismissed', 'true');
    });

    await page.goto(`${process.env.TWOCENT_BASE_URL}/login/phone`);
    await page.locator("//button[@role='combobox']").click();
    await page.getByRole('listbox').getByText('+91').click();
    await page.locator("//input[@id='mobileNumber']").fill(login_cred.mobile);

    const button = await page.locator("//button[@type='submit']");
    await page.waitForTimeout(2000);
    button.click()
    //await page.waitForURL("**/otp?phone=%2B916362355878&redirect=%2F");
    //await page.pause();
    await page.locator("//input[@autocomplete='one-time-code']").fill(login_cred.otp);
    await page.locator("//button[text()='Continue']").click();
    //await page.waitForURL('**/business/dashboard');
};