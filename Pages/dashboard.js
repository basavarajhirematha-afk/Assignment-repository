/**
 * @param {import('@playwright/test').Page} page
 */

import { closeOnboardingPopup } from "../utils/reusablemethods.js";

export async function verifydashboard(page)
{
    await closeOnboardingPopup(page);

    const currentBusiness = await page
        .locator("#business-switcher-button-desktop")
        .textContent();

    if (!currentBusiness.includes("ABC corporation")) {

        await page.locator("//button[@id='business-switcher-button-desktop']").first().click();

        await page.getByText("ABC corporation", { exact: true }).click();
    }

    const business_name = await page
        .locator("#business-switcher-button-desktop")
        .textContent();

    return business_name;
}