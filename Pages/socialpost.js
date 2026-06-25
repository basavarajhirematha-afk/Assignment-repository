import path from 'node:path';

/** 
*@param {import('@playwright/test').Page} page
 */

import { closeOnboardingPopup } from "../utils/reusablemethods.js";

export async function socialpost(page) 
{
    await closeOnboardingPopup(page);
    await page.locator("//span[text()='Asset Library']").click();
    await page.waitForURL("**/asset-library");
    await page.locator("//section[@aria-label='Social post announcement section']").click();
    const imgSize = await page.getByText("(PNG or JPG only. Max size: 10MB)").textContent();
    await page.getByText("Upload Image").setInputFiles(path.join(__dirname,"../Upload Files/sample.jpg"));
    const image_uploaded =await page.getByText("Image Uploaded ✓").textContent();
    await page.locator("//button[@aria-label='Select 3:4 aspect ratio']").click();
    //await page.pause();
    const download_promise = page.waitForEvent('download');
    await page.getByText("Share & Download").click();
    const download = await download_promise;
    const file_path = path.join(__dirname,"../Downloaded files/sample.jpg");
    await download.saveAs(file_path); 
    return{
        imgSize,
        image_uploaded
    }
    
}