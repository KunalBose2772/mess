import { NextResponse } from 'next/server';
import { appendLeadCsv, cleanInput } from '@/lib/leads';
import { sendLeadEmail } from '@/lib/mailer';
import { storeLead } from '@/lib/store-lead';
import { normalizeIndianMobile, PHONE_ERROR } from '@/lib/phone';
import { rateLimited } from '@/lib/rate-limit';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (cleanInput(body.website_spamtrap)) {
      return NextResponse.json({ ok: true, redirectTo: '/thank-you' });
    }

    if (rateLimited(request)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please call or WhatsApp +91 88934 89649.' },
        { status: 429 }
      );
    }

    const name = cleanInput(body.name).slice(0, 80);
    const phone = normalizeIndianMobile(cleanInput(body.phone));
    const email = cleanInput(body.email).slice(0, 120);
    const subject = cleanInput(body.subject).slice(0, 160);
    const area = cleanInput(body.area).slice(0, 80);
    const source = cleanInput(body.source).slice(0, 80);
    const message = [area && `Area: ${area}`, cleanInput(body.message).slice(0, 2000)].filter(Boolean).join('\n');

    if (!name) {
      return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
    }
    if (!phone) {
      return NextResponse.json({ ok: false, error: PHONE_ERROR }, { status: 400 });
    }

    await appendLeadCsv([
      new Date().toISOString().replace('T', ' ').slice(0, 19),
      source || 'General Contact Form',
      name,
      '',
      phone,
      email,
      subject,
      '',
      '',
      '',
      message,
    ]);

    // Also persist in CRM database
    const stored = await storeLead({
      channel: source || 'Web Contact Form',
      name: name,
      phone: phone,
      email: email,
      plan_interest: subject || 'General Contact',
      status: 'new',
      notes: message,
    });

    const emailed = await sendLeadEmail({
      subject: `Website enquiry from ${name}`,
      replyTo: email,
      fields: [
        ['Name', name],
        ['Phone', phone],
        ['Email', email],
        ['Interested in', subject],
        ['Message', message],
      ],
    });

    if (!emailed && !stored) {
      return NextResponse.json(
        { ok: false, error: 'We could not send your request. Please call or WhatsApp +91 88934 89649.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, redirectTo: '/thank-you' });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
