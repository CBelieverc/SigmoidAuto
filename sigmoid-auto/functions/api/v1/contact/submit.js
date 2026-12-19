const JSON_HEADERS = { 'Content-Type': 'application/json' };

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const resendKey = (env.RESEND_API_KEY || '').trim();
  if (!resendKey) {
    return jsonResponse({ success: false, message: 'Edge email service not configured' }, 503);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ success: false, message: 'Invalid JSON payload' }, 400);
  }

  const name = String(payload?.name || '').trim();
  const email = String(payload?.email || '').trim();
  const message = String(payload?.message || '').trim();

  if (!name || !email || !message) {
    return jsonResponse({ success: false, message: 'Name, email, and message are required.' }, 422);
  }

  const inquiryType = String(payload?.inquiry_type || 'project').trim();
  const isCall = inquiryType.toLowerCase() === 'call';
  const subject = isCall
    ? `[Sigmoid Auto] 15-Min Call Request from ${name}`
    : `[Sigmoid Auto] New Project Query from ${name}`;

  const scheduleLines =
    payload?.preferred_date || payload?.preferred_time
      ? `Preferred Date: ${payload.preferred_date || 'N/A'}\nPreferred Time: ${payload.preferred_time || 'N/A'}\n`
      : '';

  let attributionLines = '';
  if (payload?.region_context) {
    attributionLines += `Region / Currency: ${payload.region_context}\n`;
  }
  if (payload?.lead_source) {
    attributionLines += `Lead Source: ${payload.lead_source}\n`;
  }

  const bodyText =
    `Inquiry Type: ${inquiryType}\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Company: ${payload?.company || 'N/A'}\n` +
    `Service: ${payload?.service || 'N/A'}\n` +
    `Budget: ${payload?.budget || 'N/A'}\n` +
    `${scheduleLines}${attributionLines}\n` +
    `Message:\n${message}\n`;

  const recipient = (env.NOTIFICATION_EMAIL || 'chandanm2292@gmail.com').trim();
  const fromEmail = (env.RESEND_FROM_EMAIL || 'Sigmoid Auto <onboarding@resend.dev>').trim();

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [recipient],
      reply_to: email,
      subject,
      text: bodyText,
    }),
  });

  if (!resendRes.ok) {
    return jsonResponse(
      { success: false, message: 'Unable to deliver notification right now. Please try again.' },
      502
    );
  }

  return jsonResponse({ success: true, data: { message: 'Submission received' } }, 201);
}
