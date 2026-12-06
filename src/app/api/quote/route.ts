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

    const name = cleanInput(body.name);
    const org = cleanInput(body.org);
    const phone = normalizeIndianMobile(cleanInput(body.phone));
    const email = cleanInput(body.email);
    const type = cleanInput(body.type);
    const meals = cleanInput(body.meals);
    const diet = cleanInput(body.diet);
    const location = cleanInput(body.location);
    const message = cleanInput(body.message);

    if (rateLimited(request)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please call or WhatsApp +91 88934 89649.' },
        { status: 429 }
      );
    }
    if (phone === null) {
      return NextResponse.json({ ok: false, error: PHONE_ERROR }, { status: 400 });
    }
    if (!name || !location) {
      return NextResponse.json(
        { ok: false, error: 'Please fill in your name and delivery area.' },
        { status: 400 }
      );
    }

    await appendLeadCsv([
      new Date().toISOString().replace('T', ' ').slice(0, 19),
      'Bulk Quote Request',
      name,
      org,
      phone,
      email,
      type,
      meals,
      diet,
      location,
      message,
    ]);

    // Also persist in CRM database
    const stored = await storeLead({
      channel: 'Bulk Quote Form',
      name: name,
      organization: org,
      phone: phone,
      email: email,
      area: location,
      plan_interest: `Bulk Catering: ${meals || 'Custom'} meals (${diet || 'Mixed'})`,
      status: 'new',
      notes: `Order Type: ${type}. Message: ${message}`,
    });

    const emailed = await sendLeadEmail({
      subject: `Bulk quote request from ${name}`,
      replyTo: email,
      fields: [
        ['Name', name],
        ['Organization', org],
        ['Phone', phone],
        ['Email', email],
        ['Order frequency', type],
        ['Approx. meals', meals],
        ['Diet preference', diet],
        ['Delivery location', location],
        ['Requirements', message],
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
