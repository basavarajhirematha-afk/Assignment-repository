import {closeOnboardingPopup} from '../utils/reusablemethods'
import path from 'path';

export async function assetwebsitebtn(page)
{
    await closeOnboardingPopup(page);
    await page.locator("//span[text()='Asset Library']").click();
    await page.locator("//section[@aria-label='Website Button image section']").scrollIntoViewIfNeeded();
    await page.locator("//section[@aria-label='Website Button image section']").click();
    // const gold_color = await page.locator("(//button[@aria-label='Select Gold color'])[3]");
    // if (gold_color.isSelected());
    await page.locator("(//button[@aria-label='Select Black color'])[3]").click();
    const download_promise = page.waitForEvent('download');
    await page.mouse.wheel(0,30);
    await page.locator("//button[text()='Download']").click();
    const download = await download_promise;
    const filePath = path.join(__dirname, "../Downloaded files/twocentsburger.png");
    await download.saveAs(filePath); 
    await page.pause();
    await page.locator("//button[@aria-label='Close dialog']").click();
    await page.locator("//section[@aria-label='Table stand section']").scrollIntoViewIfNeeded();
    await page.locator("//section[@aria-label='Table stand section']").click();
    await page.getByText("Option B").click();
    await page.locator("//button[@aria-label='Select 5x7 size']").click();
    //const download_promise = page.waitForEvent('download');
    await page.mouse.wheel(0,30);
    await page.getByText("Download").last().click();
    const download_printable_stand = await download_promise;
    const print_filePath = path.join(__dirname, "../Downloaded files/printable.png");
    await download_printable_stand.saveAs(print_filePath); 
    return filePath ;
}