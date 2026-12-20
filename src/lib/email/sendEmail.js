import { SITE_CONFIG } from '@/config/site';

/**
 * Sends an email to the company inbox through the Resend HTTP API.
 * Needs RESEND_API_KEY and EMAIL_FROM (see .env.example); throws when the
 * email was not accepted, so callers never report a false success.
 * @param {{ subject: string, text: string, replyTo: string }} email
 */
export async function sendEmail({ subject, text, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    throw new Error('RESEND_API_KEY or EMAIL_FROM is not set');
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: process.env.EMAIL_TO || SITE_CONFIG.email,
      reply_to: replyTo,
      subject,
      text
    })
  });

  if (!response.ok) {
    throw new Error(`Resend responded with ${response.status}: ${await response.text()}`);
  }
}
