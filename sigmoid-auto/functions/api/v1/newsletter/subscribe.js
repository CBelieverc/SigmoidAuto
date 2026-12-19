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

  const email = String(payload?.email || '').trim();
  if (!email || !email.includes('@')) {
    return jsonResponse({ success: false, message: 'A valid email address is required.' }, 422);
  }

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
      subject: `[Sigmoid Auto] New Newsletter Subscriber: ${email}`,
      text: `New newsletter subscription from: ${email}\n`,
    }),
  });

  if (!resendRes.ok) {
    return jsonResponse({ success: false, message: 'Unable to subscribe right now.' }, 502);
  }

  return jsonResponse(
    { success: true, data: { message: 'Subscribed', already_subscribed: false } },
    201
  );
}
