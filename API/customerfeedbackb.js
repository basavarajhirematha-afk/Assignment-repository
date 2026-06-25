import 'dotenv/config'

//submit customer feedback for a business
export async function submitfeedback(request, headers, payload)
{
    let feedback_response=await request.post(`${process.env.BASE_URL}/v3/feedback`,
        {
            headers : headers,
            data : payload
        });
    return feedback_response;
}

//get the submitted feedback
export async function getsubmittedfeedback(request, headers, feedback_id) 
{
 const get_feedback_resp = await request.get(`${process.env.BASE_URL}/v3/feedback/business/${feedback_id}`,
    {
        headers : headers
    });
    return get_feedback_resp;
    
}


//adding meassage to feedback conversation
export async function addmessage(request, headers, payload)
{
    let add_message_resp = await request.post(`${process.env.BASE_URL}/v3/feedback/conversation/message`,
    {
        headers : headers,
        data : payload
    });
    return add_message_resp;
}