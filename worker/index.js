const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_TO_NUMBER = '918169776009';
const SAFE_WHATSAPP_PING_TEXT =
  'Innovara Service Alert: A new contact inquiry was submitted on innovaraservice.com. Please check your email inbox for the full details.';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

function cleanText(value, fallback = 'N/A') {
  const cleaned = String(value ?? '').trim();
  return cleaned ? cleaned.slice(0, 1000) : fallback;
}

function formatInquiryText(fields) {
  const lines = [
    'New Inquiry — Innovara Service',
    `Type: ${fields.customerType}`,
    `Name: ${fields.fullName}`,
  ];

  if (fields.customerType === 'Company') {
    lines.push(`Company: ${fields.company}`);
  }

  lines.push(
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Product: ${fields.product}`,
    `Users / Workload: ${fields.teamSize}`,
    `Requirements: ${fields.details}`
  );

  return lines.join('\n');
}

// Sends only a generic alert without any customer PII/details.
async function sendCallMeBotPing(env) {
  const digits = String(env.CALLMEBOT_PHONE || DEFAULT_TO_NUMBER).replace(
    /\D/g,
    ''
  );
  const url =
    `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
      `+${digits}`
    )}` +
    `&text=${encodeURIComponent(SAFE_WHATSAPP_PING_TEXT)}` +
    `&apikey=${encodeURIComponent(env.CALLMEBOT_API_KEY)}`;

  const response = await fetch(url, { method: 'GET' });
  const bodyText = await response.text();
  const lower = bodyText.toLowerCase();

  if (
    !response.ok ||
    lower.includes('apikey is invalid') ||
    lower.includes('not activated')
  ) {
    throw new Error(`CallMeBot error (${response.status}): ${bodyText}`);
  }
}

async function sendResendEmailAlert(env, fields, summaryText) {
  const party =
    fields.customerType === 'Company' ? fields.company : fields.fullName;

  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.ALERT_FROM_EMAIL || 'Innovara Service <onboarding@resend.dev>',
      to: [env.ALERT_TO_EMAIL],
      reply_to: fields.email,
      subject: `[Innovara Inquiry] ${fields.product} - ${party}`,
      text: summaryText,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend API ${response.status}: ${errText}`);
  }
}

async function handleContactPost(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const customerType = cleanText(body.customerType, 'Company');
  const fields = {
    customerType,
    fullName: cleanText(body.fullName, ''),
    company:
      customerType === 'Company' ? cleanText(body.company, '') : 'Individual',
    email: cleanText(body.email, ''),
    phone: cleanText(body.phone, ''),
    product: cleanText(body.product, 'General Inquiry'),
    teamSize: cleanText(body.teamSize, 'N/A'),
    details: cleanText(body.details, 'No additional details'),
  };

  if (
    !fields.fullName ||
    !fields.email ||
    !fields.phone ||
    (customerType === 'Company' && !fields.company)
  ) {
    return jsonResponse(
      { ok: false, error: 'Please complete all required fields.' },
      400
    );
  }

  const hasEmail = Boolean(env.RESEND_API_KEY && env.ALERT_TO_EMAIL);
  const hasCallMeBot = Boolean(env.CALLMEBOT_API_KEY);

  if (!hasEmail) {
    return jsonResponse(
      {
        ok: false,
        error:
          'RESEND_API_KEY and ALERT_TO_EMAIL secrets are not configured in Cloudflare Workers yet.',
      },
      503
    );
  }

  const summaryText = formatInquiryText(fields);

  try {
    await sendResendEmailAlert(env, fields, summaryText);
  } catch (err) {
    console.error('Email alert delivery failed:', err);
    return jsonResponse(
      { ok: false, error: 'Failed to deliver inquiry email.' },
      502
    );
  }

  if (hasCallMeBot) {
    try {
      await sendCallMeBotPing(env);
    } catch (err) {
      // Email already succeeded; log ping error without losing the submission.
      console.error('WhatsApp ping failed:', err);
    }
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
