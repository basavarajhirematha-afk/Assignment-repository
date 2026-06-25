export function header() 
{
    return {
        'device-id': process.env.DEVICE_ID,
        authorization: `Bearer ${process.env.ADMIN_TOKEN}`,
        'content-type' : application/json
    };
}