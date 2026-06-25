

export function bussinessdatacreation()
{
    return {
            "corporationName": "Corporation",
            "businessName": "business",
            "businessTypeId": "018ff79e-1975-422e-b4f1-53c805ba093a",
            "businessCity": "new york",
            "state": "California",
            "zip": "90210",
            "country": "US",
            "phone": "+1234567890",
            "address": "123 Main St",
            "fsq_id": "018ff79e-1975-422e-b4f1-53c805ba093a",
            "businessLogo": "imagename.jpg",
            "businessHeroImage": "imagename.png",
            "yelpLink": "http://www.yelp.com",
            "googleLink": "http://www.google.com",
            "userEmails": ["user@gmail.com"],
            "qrCodeHandling": "AUTO_GENERATE",
            "manualQrCode": "CUSTOM-QR-123",
            "patronIncentivePromotion": false,
            "patronIncentiveAmount": 100,
            "allowPatronFeedbackFork": true,
            "externalId": "someExternalId123",
            "provider": "foursquare",
            "tags": [
                    "vip",
                    "franchise"
                    ],
            "integrationsEnabled": false,
            "googleReviewsHubEnabled": false
    };
};

export function updatebussinessdata ()
{
    return{
            "corporationName": "Corporation",
            "businessName": "business",
            "businessTypeId": "018ff79e-1975-422e-b4f1-53c805ba093a",
            "businessCity": "new york",
            "state": "California",
            "zip": "90210",
            "country": "US",
            "phone": "+1234567890",
            "address": "123 Main St",
            "fsq_id": "018ff79e-1975-422e-b4f1-53c805ba093a",
            "businessLogo": "imagename.jpg",
            "businessHeroImage": "imagename.png",
            "yelpLink": "http://www.yelp.com",
            "googleLink": "http://www.google.com",
            "userEmails": ["user@gmail.com"],
            "qrCodeHandling": "AUTO_GENERATE",
            "manualQrCode": "CUSTOM-QR-123",
            "patronIncentivePromotion": false,
            "patronIncentiveAmount": 100,
            "allowPatronFeedbackFork": true,
            "externalId": "someExternalId123",
            "provider": "foursquare",
            "tags": [
                    "vip",
                    "franchise"
                    ],
            "integrationsEnabled": false,
            "googleReviewsHubEnabled": false

    };
};

export function params()
{
     let params= 
     {
        data :
        {
        "pageNo" : 1,
        "pageSize" : 10,
        "search" : "",
        "status" : "",
        "sortBy" : "",
        "sortOrder" : ""
        }
    }   
    return params;

}

export function customerfeedback()
{
        return{
        "business_id": "123e4567-e89b-12d3-a456-426614174000",
        "business_data": {
                        "external_id": "4b794609f964a520c1f12ee3",
                        "name": "Example Business",
                        "city": "New York",
                        "state": "NY",
                        "country": "US",
                        "zipcode": "10001",
                        "address": "Any address",
                        "phoneNumber": "+1234567890",
                        "external_category": "restaurant/13000"
                        },
        "type": [
                "d8328a68-04f3-4df3-b5b8-dcd2d4632b18",
                "5ec7a691-6448-4b22-992f-c34ae1df8a98"
                ],
        "message": "Overall great experience at this establishment",
        "likelihood_of_return": 68,
        "is_anonymous": false
        }
}


export function addmessagepayload(conversation_id)
{
        return{
        "conversation_id": conversation_id,
        "message": "Thank you for your feedback! We'll look into this.",
        "show_review_link": true,
        "sent_via": "BUSINESS_DASHBOARD"
        }

}

// login cred
export function getLoginData() 
{
    return {
        mobile : process.env.TWOCENT_MOBILE,
        otp : process.env.TWOCENT_OTP
    };
}

//create offer
export function createofferdata() 
{
        return{
                title : "testoffer",
                desc : "offer description"
        }
        
}


// feedback response data
export const responseData = {
    feedbackResponse: "i want to submit my feedback : Good."
};