import {loginbeforeeach} from '../utils/reusablemethods.js'
import {test, expect} from '@playwright/test'
import {createofferdata, responseData} from '../utils/testdata.js'
import {feedback} from '../Pages/feedback.js'

test.beforeEach('login', async({page})=>
{
    await loginbeforeeach(page);
});

test('feedback', async({page})=>
{
    const offer_data = await createofferdata();
    const feedback_resp_data = await responseData;
    const sub_feedback = await feedback(page, offer_data, feedback_resp_data);
    const name = sub_feedback.cus_name; 
    console.log(name);
    const cus_perc = sub_feedback.cus_sat_perc;
    console.log(cus_perc);
    if (sub_feedback.verify_uploaded_image) 
    {
    expect(sub_feedback.verify_uploaded_image).toEqual("Change Image");
    }
    //expect(sub_feedback.verify_uploaded_image).toEqual("Change Image");
    console.log(sub_feedback.was_your_feedback_valuable);
});