import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const clean = (value: unknown, max = 2000) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = clean(body.name, 120);
    const email = clean(body.email, 180);
    const phone = clean(body.phone, 40);
    const interest = clean(body.interest, 120);
    const message = clean(body.message, 3000);
    const website = clean(body.website, 200); // honeypot

    if (website) return NextResponse.json({ ok: true });
    if (!name || !email || !phone || !interest || !message) {
      return NextResponse.json({ ok: false, error: 'Please complete all required fields.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const text = [
      'New Wealth Hub website enquiry',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Interested in: ${interest}`,
      `Message: ${message}`,
    ].join('\n');

    const emailKey = process.env.RESEND_API_KEY;
    const emailFrom = process.env.ENQUIRY_FROM_EMAIL;
    const emailTo = process.env.ENQUIRY_TO_EMAIL || 'wealthtech94@gmail.com';
    const waToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const waTo = process.env.WHATSAPP_TO;

    const tasks: Promise<{ channel: string; ok: boolean; detail?: string }>[] = [];

    if (emailKey && emailFrom) {
      tasks.push(fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${emailKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: emailFrom, to: [emailTo], subject: `New Wealth Hub enquiry — ${interest}`, text, reply_to: email }),
      }).then(async response => ({ channel: 'email', ok: response.ok, detail: response.ok ? undefined : await response.text() }))
        .catch(error => ({ channel: 'email', ok: false, detail: String(error) })));
    } else {
      tasks.push(Promise.resolve({ channel: 'email', ok: false, detail: 'Email provider is not configured.' }));
    }

    if (waToken && waPhoneId && waTo) {
      tasks.push(fetch(`https://graph.facebook.com/v21.0/${waPhoneId}/messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${waToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to: waTo, type: 'text', text: { preview_url: false, body: text } }),
      }).then(async response => ({ channel: 'whatsapp', ok: response.ok, detail: response.ok ? undefined : await response.text() }))
        .catch(error => ({ channel: 'whatsapp', ok: false, detail: String(error) })));
    } else {
      tasks.push(Promise.resolve({ channel: 'whatsapp', ok: false, detail: 'WhatsApp Business Platform is not configured.' }));
    }

    const results = await Promise.all(tasks);
    const delivered = results.filter(result => result.ok).map(result => result.channel);
    if (delivered.length === 2) return NextResponse.json({ ok: true, message: 'Your enquiry has been sent successfully.' });
    if (delivered.length === 1) return NextResponse.json({ ok: false, partial: true, delivered, error: `Your enquiry reached ${delivered[0]}, but the other notification could not be delivered. Please contact Wealth Hub directly on WhatsApp as well.` }, { status: 502 });

    return NextResponse.json({ ok: false, error: 'The enquiry service is not fully configured yet. Please contact Wealth Hub directly using the WhatsApp link or email address.' }, { status: 503 });
  } catch {
    return NextResponse.json({ ok: false, error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
