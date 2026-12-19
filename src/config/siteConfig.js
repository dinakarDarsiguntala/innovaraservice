/**
 * Central configuration for Innovara Service (No database required).
 *
 * 1) EMAIL INTEGRATION    -> Update `emailIntegration.receiverEmail`
 * 2) WHATSAPP INTEGRATION -> Update `whatsappIntegration.number` + (`callmebotApiKey` or `webhookUrl`)
 * 3) GOOGLE FORM EMBED    -> Update `googleForm.embedUrl` (optional)
 */
export const siteConfig = {
  companyName: 'Innovara Service',
  tagline: 'Cloud. Workspace. Cyber Resilience.',

  // =========================================================================
  // 1. EMAIL INTEGRATION (Where you receive every Submit directly)
  // Replace `receiverEmail` with your own Email ID.
  // On the very first Submit, FormSubmit sends a 1-click activation email
  // to your inbox; after that, all form details arrive directly in your Email.
  // =========================================================================
  emailIntegration: {
    enabled: false,
    receiverEmail: 'solutions@innovaraservice.com',
    displayEmail: 'contact@innovaraservice.com',
    subjectPrefix: '[Innovara Service Inquiry]',
  },

  // =========================================================================
  // 2. WHATSAPP INTEGRATION (Background delivery — NO WhatsApp page redirect)
  // Replace `number` with your WhatsApp number (country code + digits only,
  // no '+' or spaces — e.g. '919876543210').
  //
  // To receive messages silently in WhatsApp without redirecting the visitor:
  // Option A (Free & Quick): Get a CallMeBot API key by sending
  //   "I allow callmebot to send me messages" to +34 644 71 98 39 on WhatsApp,
  //   then paste your key into `callmebotApiKey` below.
  // Option B (Official/Business): Paste a Zapier / Make / WhatsApp Cloud API
  //   proxy endpoint into `webhookUrl` below.
  // =========================================================================
  whatsappIntegration: {
    number: '+918169776009',
    apiEndpoint: '/api/contact',
    callmebotApiKey: '',
    webhookUrl: '',
    defaultGreeting:
      'Hello Innovara Service, I would like to know more about your cloud & IT solutions.',
  },

  // Display phone & office details
  phone: '+918169776009',
  address: 'We operate as a remote-first company and currently do not have a physical office location.For business enquiries, partnerships, or support, please contact us through the details below',
  businessHours: 'Mon – Sat | 9:00 AM – 7:00 PM IST (24/7 Cloud NOC Support)',

  // =========================================================================
  // 3. GOOGLE FORM EMBED (Optional)
  // Paste your Google Form `?embedded=true` URL and set `isConfigured: true`.
  // =========================================================================
  googleForm: {
    isConfigured: false,
    embedUrl:
      'https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/viewform?embedded=true',
    directUrl: 'https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/viewform',
  },
};
