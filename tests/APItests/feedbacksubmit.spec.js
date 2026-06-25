import {test, expect} from '@playwright/test'
import { request } from 'node:http'
import { header } from '../../utils/headers';
import { customerfeedback } from '../../utils/testdata';


test.describe.serial('feedback flow', ()=>
{
    //creating customer feedback for a business
    let feedback_id;
    test.skip('submit customer feedback for a business', async({request})=>
    {
        const headers = await header();
        const data = await payload();
        let feedback_response=await submitfeedback(request, headers, data);
        expect(feedback_response.status()).toBe(201);
        const feed_resp_body=await feedback_response.json();
        expect(feed_resp_body.data.business.id).toBe("123e4567-e89b-12d3-a456-426614174000");
        expect(feed_resp_body.data.points_earned).toBe(10);
        feedback_id = feed_resp_body.data.id;
    });


    //getting feedback ID and validating the submitted feedback
    let conversation_id;
    test.skip('validating submitted feedback using feedback id', async({request})=>
    {
        const headers = header();
        const get_feedback_resp = await getsubmittedfeedback(request, headers, feedback_id);
        expect(get_feedback_resp.status()).toBe(200);
        const feedback_resp_body = await get_feedback_resp.json();
        conversation_id = feedback_resp_body.data.conversationId;

    });

    //add a message to feedback conversation

    test.skip('adding message to feedback conversation', async({request})=>
    {
        const headers = await header();
        const payload = await addmessagepayload(conversation_id);
        let add_message_resp = await addmessage(request, headers, payload);
        expect(add_message_resp.status()).toBe(201);

    });
});