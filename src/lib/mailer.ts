import nodemailer from 'nodemailer';

interface LeadEmail {
  subject: string;
  /** Label/value rows shown in the email body. Empty values are skipped. */
  fields: Array<[string, string]>;
  replyTo?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Emails a website enquiry to the business inbox over SMTP.
 * Returns false (never throws) when SMTP is not configured or delivery fails.
 */
export async function sendLeadEmail({ subject, fields, replyTo }: LeadEmail): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEADS_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Lead email skipped: SMTP_HOST, SMTP_USER and SMTP_PASS must be set.');
    return false;
  }

  const port = Number(SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transport.sendMail({
      from: { name: "Student's Mess Website", address: SMTP_USER },
      to: LEADS_TO || SMTP_USER,
      replyTo: replyTo && EMAIL_PATTERN.test(replyTo) ? replyTo : undefined,
      subject: subject.replace(/\s+/g, ' ').slice(0, 150),
      text: fields
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}`)
        .join('\n'),
    });
    return true;
  } catch (err) {
    console.error('Lead email failed:', err instanceof Error ? err.message : err);
    return false;
  }
}
