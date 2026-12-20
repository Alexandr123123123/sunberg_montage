'use server';

import { sendEmail } from '@/lib/email/sendEmail';
import { quoteRequestSchema } from './schema';

/**
 * Validates a quote request and emails it to the company.
 * @param {import('./schema').QuoteRequest} input
 * @returns {Promise<{ ok: boolean }>}
 */
export async function submitQuoteRequest(input) {
  const result = quoteRequestSchema.safeParse(input);

  if (!result.success) {
    return { ok: false };
  }

  const { name, phone, email, projectType, message, website } = result.data;

  if (website) {
    return { ok: true };
  }

  try {
    await sendEmail({
      subject: `Offerteaanvraag: ${name} (${projectType})`,
      text: `Naam: ${name}\nTelefoon: ${phone}\nE-mail: ${email}\nType project: ${projectType}\n\n${message}`,
      replyTo: email
    });
    return { ok: true };
  } catch (error) {
    console.error('Quote request could not be sent:', error);
    return { ok: false };
  }
}
