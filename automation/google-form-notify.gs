/**
 * Google Apps Script — Automatic Email + WhatsApp Notification on Google Form Submit
 * (Zero Database Required)
 *
 * Setup:
 * 1. Open your Google Form -> "Responses" tab -> click "Link to Sheets".
 * 2. In the linked Google Sheet, open "Extensions" -> "Apps Script".
 * 3. Paste this code, fill in NOTIFY_EMAIL and WHATSAPP settings below, and save.
 * 4. Click "Triggers" (clock icon on the left) -> "+ Add Trigger":
 *      - Function: onFormSubmit
 *      - Event source: From spreadsheet
 *      - Event type: On form submit
 */

const CONFIG = {
  NOTIFY_EMAIL: 'YOUR_EMAIL@example.com', // Replace with your email ID
  WHATSAPP_PHONE: '91XXXXXXXXXX',         // Replace with your WhatsApp number (country code + digits)
  // Option A: CallMeBot API key (free personal alert) -> https://www.callmebot.com/blog/free-api-whatsapp-messages/
  CALLMEBOT_API_KEY: '',
  // Option B: Custom Webhook / Zapier / Make / WhatsApp Cloud API bridge URL (optional)
  WHATSAPP_WEBHOOK_URL: '',
};

function onFormSubmit(e) {
  const responses = e.namedValues || {};
  const lines = ['New Innovara Service Inquiry (Google Form):', ''];

  Object.keys(responses).forEach((key) => {
    const val = Array.isArray(responses[key])
      ? responses[key].join(', ')
      : responses[key];
    lines.push(key + ': ' + val);
  });

  const messageText = lines.join('\n');

  // 1. Send Email Notification
  if (CONFIG.NOTIFY_EMAIL && CONFIG.NOTIFY_EMAIL.indexOf('YOUR_EMAIL') === -1) {
    MailApp.sendEmail({
      to: CONFIG.NOTIFY_EMAIL,
      subject: '[Innovara Service] New Website Inquiry',
      body: messageText,
    });
  }

  // 2A. Send WhatsApp Message via CallMeBot (if configured)
  if (CONFIG.CALLMEBOT_API_KEY && CONFIG.WHATSAPP_PHONE) {
    const url =
      'https://api.callmebot.com/whatsapp.php?phone=' +
      encodeURIComponent(CONFIG.WHATSAPP_PHONE) +
      '&text=' +
      encodeURIComponent(messageText) +
      '&apikey=' +
      encodeURIComponent(CONFIG.CALLMEBOT_API_KEY);
    UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  }

  // 2B. Or forward JSON to a WhatsApp Cloud API / Zapier / Make Webhook (if configured)
  if (CONFIG.WHATSAPP_WEBHOOK_URL) {
    UrlFetchApp.fetch(CONFIG.WHATSAPP_WEBHOOK_URL, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        phone: CONFIG.WHATSAPP_PHONE,
        message: messageText,
        fields: responses,
      }),
      muteHttpExceptions: true,
    });
  }
}
