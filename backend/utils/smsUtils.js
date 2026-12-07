/**
 * Utility to simulate sending SMS notifications to users.
 * In a real-world scenario, this would integrate with a provider like Twilio, Nexmo, or a local Sri Lankan SMS gateway.
 */

const sendSMS = async (phoneNumber, message) => {
    // For now, we simulate the SMS by logging it to the console with a "SENT" status.
    // In a production environment, you would use an API call here.

    console.log('--------------------------------------------------');
    console.log(`[SMS SUBMITTED] To: ${phoneNumber}`);
    console.log(`[MESSAGE CONTENT]: ${message}`);
    console.log('--------------------------------------------------');

    // Simulate async operation
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`[SMS DELIVERED] Successfully sent to ${phoneNumber}`);
            resolve(true);
        }, 1000);
    });
};

const notifyVendorStatus = async (user, status) => {
    const phoneNumber = user.phoneNumber || 'N/A';
    let message = '';

    if (status === 'approved') {
        message = `BuyToday.lk: Hello ${user.name}, your vendor account has been ACCEPTED! You can now log in and start selling your products.`;
    } else if (status === 'rejected') {
        message = `BuyToday.lk: Hello ${user.name}, unfortunately, your vendor account was NOT accepted at this time. Please contact support for more details.`;
    }

    if (phoneNumber !== 'N/A' && message) {
        await sendSMS(phoneNumber, message);
    } else {
        console.log(`[SMS SKIPPED] ${!message ? 'No status message defined' : 'Phone number missing for user ' + user.name}`);
    }
};

module.exports = { sendSMS, notifyVendorStatus };
