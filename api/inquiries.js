import { isEmailAddress, validateInquiry } from '../src/lib/inquiryValidation.js';

function respond(res, status, body) {
  return res.status(status).json(body);
}

function readBody(req) {
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return req.body;
}

async function sendEmail({ apiKey, from, to, subject, text, replyTo }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: [to], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(4500),
  });
  return response.ok;
}

async function attemptEmail(messageType, options) {
  try {
    const sent = await sendEmail(options);
    if (!sent) console.error(`${messageType} was rejected by the email provider.`);
    return sent;
  } catch (error) {
    console.error(`${messageType} failed:`, error.message);
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, { error: 'Method not allowed.' });
  }

  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return respond(res, 403, { error: 'Cross-origin inquiry requests are not accepted.' });
      }
    } catch {
      return respond(res, 403, { error: 'Invalid request origin.' });
    }
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 16_000) {
    return respond(res, 413, { error: 'Inquiry is too large.' });
  }

  const validation = validateInquiry(readBody(req));
  if (validation.honeypot) return respond(res, 202, { ok: true });
  if (validation.error) return respond(res, 400, { error: validation.error });

  const {
    SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY,
    RESEND_API_KEY,
    INQUIRY_NOTIFY_TO,
    INQUIRY_FROM_EMAIL,
  } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !RESEND_API_KEY || !INQUIRY_NOTIFY_TO || !INQUIRY_FROM_EMAIL) {
    return respond(res, 503, { error: 'Inquiry delivery is not configured. Please use WhatsApp or email instead.' });
  }

  const inquiry = validation.value;
  const supabaseUrl = SUPABASE_URL.replace(/\/+$/, '');
  let supabaseResponse;
  try {
    supabaseResponse = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        full_name: inquiry.name,
        contact: inquiry.contact,
        consented_at: new Date().toISOString(),
        route: inquiry.route,
        travel_window: inquiry.travelWindow,
        group_size: inquiry.groupSize,
        travel_style: inquiry.travelStyle,
        trip_notes: inquiry.tripNotes,
      }),
      signal: AbortSignal.timeout(4500),
    });
  } catch (error) {
    console.error('Inquiry storage request failed:', error.message);
    return respond(res, 502, { error: 'We could not confirm recording your inquiry. Please try WhatsApp or email instead.' });
  }

  if (!supabaseResponse.ok) {
    console.error('Inquiry storage failed with status', supabaseResponse.status);
    return respond(res, 502, { error: 'We could not record your inquiry. Please try WhatsApp or email instead.' });
  }

  const inquiryText = [
    `Name: ${inquiry.name}`,
    `Contact: ${inquiry.contact}`,
    `Route: ${inquiry.route}`,
    `Travel window: ${inquiry.travelWindow}`,
    `Travelers: ${inquiry.groupSize}`,
    `Travel style: ${inquiry.travelStyle}`,
    `Notes: ${inquiry.tripNotes || 'None provided'}`,
  ].join('\n');

  const notificationTask = attemptEmail('Inquiry notification email', {
    apiKey: RESEND_API_KEY,
    from: INQUIRY_FROM_EMAIL,
    to: INQUIRY_NOTIFY_TO,
    subject: `New trip inquiry: ${inquiry.route}`,
    text: inquiryText,
    replyTo: isEmailAddress(inquiry.contact) ? inquiry.contact : undefined,
  });

  const confirmationTask = isEmailAddress(inquiry.contact)
    ? attemptEmail('Inquiry confirmation email', {
        apiKey: RESEND_API_KEY,
        from: INQUIRY_FROM_EMAIL,
        to: inquiry.contact,
        subject: 'We received your Undiscovered Roads inquiry',
        text: `Hello ${inquiry.name},\n\nWe have received your inquiry about ${inquiry.route}. The route desk will follow up after reviewing your dates and requirements. This is not a booking confirmation.\n\nUndiscovered Roads`,
      })
    : Promise.resolve(false);

  const [notificationSent, confirmationSent] = await Promise.all([notificationTask, confirmationTask]);

  return respond(res, 202, { ok: true, notificationSent, confirmationSent });
}
