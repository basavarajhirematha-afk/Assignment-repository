import {closeOnboardingPopup} from '../utils/reusablemethods'
import path from 'node:path';

export async function emailsign(page) 
{
    await closeOnboardingPopup(page);
    //await page.pause();
    await page.locator("//span[text()='Asset Library']").click();
    await page.locator("//section[@aria-label='Email signature section']").click();
    const mail_page_header = await page.locator("//h1[text()='Email Signature']").textContent();
    const download_promise = page.waitForEvent('download');
    await page.locator("//button[text()='Download']").click();
    const download = await download_promise;
    const file_path = path.join(__dirname, "../Downloaded files/mailsign.png");
    download.saveAs(file_path);
    //opens new tab
    const pagePromise = page.context().waitForEvent('page');
    await page.locator("//a[@aria-label='Visit Twocents website (opens in new tab)']").click();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    const feed_back_url = await page.url();
    await page.bringToFront();
    return {mail_page_header, file_path, feed_back_url};

}