/**
 * @param {import('@playwright/test').Page} page
 */
import path from 'path'

import { closeOnboardingPopup } from "../utils/reusablemethods.js";

export async function assertlibrary(page) 
{
    //await page.waitForURL("**/business/dashboard");
    await closeOnboardingPopup(page);
    await page.locator("//span[text()='Asset Library']").click();
    //await page.pause();
    await page.locator("//div[@aria-label='Click to view QR code details']").click();
    // get qr code for qr code only 
    await page.locator("//button[@role='combobox']").first().click();
    await page.getByText('QR Code Only', { exact: true }).click();
    const qrImage=await page.locator("(//img[contains(@alt,'QR code') and @loading='eager'])[2]");
    const srcBefore = await qrImage.getAttribute("src");
    console.log(srcBefore);
    // get qr code for 
    await page.locator("//button[@role='combobox']").first().click();
    await page.getByText('Give us your Twocents', { exact: true }).click();
    const qrImage2=await page.locator("(//img[contains(@alt,'QR code') and @loading='eager'])[2]");
    const srcafter = await qrImage2.getAttribute("src");
    console.log(srcafter);
    const QR_desc=await page.locator("//p[@aria-describedby='qr-code-title']").textContent();
    //downloading file
    const download_promise= page.waitForEvent('download');
    await page.locator("//button[text()='Download']").click();
    const download=await download_promise;
    const file_path = path.join(__dirname, "../Downloaded files/qrcodefile.png");
    await download.saveAs(file_path);
    const fileName = download.suggestedFilename();
    return {srcBefore, srcafter, QR_desc, fileName}; 
    
}