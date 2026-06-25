import path from 'node:path';
import {closeOnboardingPopup} from '../utils/reusablemethods'
/**
 * @param {import('@playwright/test').Page} page
 */

export async function feedback(page, offer_data, feedback_resp_data) 
{
    await closeOnboardingPopup(page);
    await page.waitForLoadState();
    await page.locator("//span[text()='Feedback']").click({force : true});
    
    //await page.locator("//span[text()='Satisfaction']").click();
    // const checkbox = await page.locator("//span[text()='0–24%']/preceding-sibling::span").check();
    
    //await page.pause();

    //filtering unresponded feedbacks
    await page.pause();
    await page.locator("//button[@aria-label='Filter by status']").click();
    await page.locator("//span[text()='Unresponded']/preceding-sibling::span").check();


    await page.locator("//div[@class='flex flex-col gap-2']/button[3]").click();

    await page.mouse.wheel(0,50);
    if(await page.getByText("Generate Response").isVisible())
    {
        await page.getByText("Generate Response").click({force : true});
        await page.locator("//button[@aria-label='Send response']").click();

         //filtering read response to validate
        await page.locator("//button[contains(@aria-label,'Filter by status')]").click();
        await page.locator("//span[text()='Unresponded']/preceding-sibling::span").uncheck();
        await page.locator("(//h2[text()='Read']/parent::div/following-sibling::div/child::button)[1]").click();

        //searching for responded feedback
        await page.pause();
        //await page.getByPlaceholder("Search feedback...").fill(feedback_resp_data.feedbackResponse);
        //await page.keyboard.press('Enter');

        //await page.locator("//div[@class='flex flex-col gap-2']/button[1]").click();

        //giving comments to the feedback wheather good or not
        const was_your_feedback_valuable = await page.locator("//section[@aria-label='Was this feedback valuable?']").textContent();
        await page.getByText("Really Valuable!").click();
        return{was_your_feedback_valuable};
    }
    else
    {
    const cus_name = await page.locator("//section[contains(@aria-label, 'user suggestion info')]/div/button/following-sibling::h2").textContent();
    const cus_sat_perc = await page.locator("//section[contains(@aria-label, 'feedback satisfaction')]/h3/following-sibling::div/h3").textContent();
    await page.mouse.wheel(0,30);
    await page.locator("//button[@aria-label='Add offer to response']").click();

    //creating offers to the feedback response 
    await page.getByRole('menuitem', {name : 'Create New Offer'}).click();
    await page.getByPlaceholder("eg. 20% off your next visit").fill(offer_data.title);
    await page.getByPlaceholder("Describe your offer in detail").fill(offer_data.desc);
    await page.locator('//input[@type="file"]').setInputFiles(path.join(__dirname,"../Upload Files/sample.png"));
    const verify_uploaded_image = await page.getByText("Change Image").textContent();
    await page.getByText("Save Offer").click();

    //selecting created offers and submitted response
    await page.locator("(//menu[@aria-label='Available offers'])/button[1]").click();
    await page.getByPlaceholder("Write your response here...").fill(feedback_resp_data.feedbackResponse);
    await page.locator("//button[@aria-label='Send response']").click();

    //filtering read response to validate
    await page.locator("//button[contains(@aria-label,'Filter by status')]").click();
    await page.locator("//span[text()='Unresponded']/preceding-sibling::span").uncheck();
    await page.locator("(//h2[text()='Read']/parent::div/following-sibling::div/child::button)[1]").click();

    //searching for responded feedback
    
    await page.getByPlaceholder("Search feedback...").fill(feedback_resp_data.feedbackResponse);
    await page.keyboard.press('Enter');

    //giving comments to the feedback wheather good or not
    await page.locator("(//h2[text()='Read']/parent::div/following-sibling::div/child::button)[1]").click();
    const was_your_feedback_valuable = await page.locator("//section[@aria-label='Was this feedback valuable?']").textContent();
    await page.getByText("Really Valuable!").click();
    return{cus_name, cus_sat_perc, verify_uploaded_image};
    }
    
}


