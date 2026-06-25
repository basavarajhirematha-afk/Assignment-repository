import { header } from "../../utils/headers";
import { bussinessdatacreation, updatebussinessdata, params } from "../../utils/testdata";
import { createbusiness } from "../../API/AdminbusinessAPI";
import {test, expect} from '@playwright/test'
import { request } from "node:http";


//create business and validate
test.skip ('create business', async({request})=>
  {
    const headers= await header();
    let payload = await bussinessdatacreation();
    let response = await createbusiness(request,headers,payload);
    console.log(response.status());
    expect.soft(response.status()).toBe(201);
    let response_body=await response.json();
    console.log(response_body);

  });


// Verifiyng creating business using get method
let business_id;
let QR_name;
test.skip('view created business', async({request})=>
{
  const headers = await header();
  let Get_response =await viewbusiness(request, headers);
  expect(Get_response.status()).toBe(200);
  const response_body=Get_response.json();
  business_id=response_body.data.businesses[0].id;
  QR_name=response_body.data.businesses[0].qr_code.name;

});


// validating business updation 
test.skip('updating business', async({request})=>
{
 const headers = await header();
 let payload = await updatebussinessdata();
 let update_response= await updatebusiness(request, headers, business_id, payload);
 expect(update_response.status()).toBe(200);
  
});


//validating updated business using get method
let tag_id;
test.skip('validating updated business and getting tag id', async({request})=>
{
  const headers = await header();
  tag_id=await viewupdatedbusiness(request, header, business_id);

});


//validating deleted tag
test.skip('deleting tag from above business_id', async({request})=>
{
  const headers = header();
  let deleted_tag=await deletetag(request, headers, business_id, tag_id);
  expect(deleted_tag.status()).toBe(200);

});


// fetching QR code details 
test.skip('fetching qr codes and details', async({request})=>
  {
    const headers=header();
    const qrParams= params();
    let qrcodedetails=await QRcodedetails(request, headers,qrParams);
    expect(qrcodedetails.status()).toBe(200);
    let QR_body=await qrcodedetails.json();
    expect(QR_body.data.qrCodes[0].name).toContain(QR_name);
  });