const GRAPH_API_VERSION = 'v21.0';
const DEFAULT_TO_NUMBER = '918169776009';
const DEFAULT_TEMPLATE_NAME = 'new_website_lead';
const DEFAULT_TEMPLATE_LANG = 'en';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

// Meta Cloud API rejects empty params, newlines, tabs, or 5+ consecutive spaces.
function sanitizeParam(value, fallback = 'N/A') {
  const cleaned = String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleaned) {
    return fallback;
  }

  return cleaned.slice(0, 1000);
}

async function handleContactPost(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const fullName = sanitizeParam(body.fullName, '');
  const customerType = sanitizeParam(body.customerType, 'Company');
  const company =
    customerType === 'Company'
      ? sanitizeParam(body.company, '')
      : 'Individual';
  const email = sanitizeParam(body.email, '');
  const phone = sanitizeParam(body.phone, '');
  const product = sanitizeParam(body.product, 'General Inquiry');
  const teamSize = sanitizeParam(body.teamSize, 'N/A');
  const details = sanitizeParam(body.details, 'No additional details');

  if (!fullName || !email || !phone || (customerType === 'Company' && !company)) {
    return jsonResponse(
      { ok: false, error: 'Please complete all required fields.' },
      400
    );
  }

  const token = env.WHATSAPP_TOKEN;
  const phoneNumberId = env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    return jsonResponse(
      {
        ok: false,
        error:
          'WhatsApp Cloud API secrets are not configured in Cloudflare Workers yet.',
      },
      503
    );
  }

  const toNumber = String(env.WHATSAPP_TO_NUMBER || DEFAULT_TO_NUMBER).replace(
    /\D/g,
    ''
  );
  const templateName = env.WHATSAPP_TEMPLATE_NAME || DEFAULT_TEMPLATE_NAME;
  const templateLang = env.WHATSAPP_TEMPLATE_LANG || DEFAULT_TEMPLATE_LANG;

  const metaPayload = {
    messaging_product: 'whatsapp',
    to: toNumber,
    type: 'template',
    template: {
      name: templateName,
      language: { code: templateLang },
      components: [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: customerType },
            { type: 'text', text: fullName },
            { type: 'text', text: company },
            { type: 'text', text: email },
            { type: 'text', text: phone },
            { type: 'text', text: product },
            { type: 'text', text: teamSize },
            { type: 'text', text: details },
          ],
        },
      ],
    },
  };

  const metaResponse = await fetch(
    `https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(
      phoneNumberId
    )}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metaPayload),
    }
  );

  if (!metaResponse.ok) {
    const errText = await metaResponse.text();
    console.error('Meta WhatsApp API error:', metaResponse.status, errText);
    return jsonResponse(
      { ok: false, error: 'Failed to deliver WhatsApp notification.' },
      502
    );
  }

  return jsonResponse({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
      }
      return handleContactPost(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
