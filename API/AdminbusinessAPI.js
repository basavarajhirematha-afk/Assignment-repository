import 'dotenv/config'
import { header } from '../utils/headers';
import { request } from 'node:http';

// creating business
export async function createbusiness (request, headers, payload)
{
    const create_business_response= await request.post(`${process.env.BASE_URL}/v2/admin/business`,
    {
    headers : headers,
    data : payload
    });
    return create_business_response;
};

// checking created business
export async function viewbusiness(request, headers)
{
    let get_response=await request.get(`${process.env.BASE_URL}/v2/admin/business/`, 
    {
        headers : headers
    });
    return get_response;
}


//updating business
export async function updatebusiness (request, headers, business_id, payload)
{
    const update_business_response = await request.put(`${process.env.BASE_URL}/v2/admin/business/${business_id}`,
        {
            headers : headers,
            data : payload
        });
        return update_business_response;
};

//checking updated business
export async function viewupdatedbusiness(request, headers, business_id)
{
    let tag_id=await request.get(`${process.env.BASE_URL}/v2/admin/business/${business_id}`, 
    {
        headers : headers
    });
    return tag_id;
};


//deleting business tag
export async function deletetag(request, headers, business_id, tag_id)
{
  let deleted_tag=await request.delete(`${process.env.BASE_URL}/v1/admin/business/${business_id}/tags/${tag_id}`,
  {
    headers : headers
  });
  return deleted_tag; 
};


//fetching QR code details
export async function QRcodedetails(request, headers, qrParams) 
{
    let qrcodedetails=await request.post(`${process.env.BASE_URL}/v2/admin/qr`,
    {
        headers : headers,
        params : qrParams
    });
    return qrcodedetails;
    
}
