import type { EnquiryInput } from './enquiry.js';

const required = (name: string) => {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing server configuration: ${name}`);
  return value;
};

export async function sendWhatsAppNotification(recipient: string, enquiry: EnquiryInput): Promise<void> {
  if (!/^\d{8,15}$/.test(recipient)) throw new Error('Recipient must contain 8-15 digits only.');

  const accessToken = required('WHATSAPP_ACCESS_TOKEN');
  const phoneNumberId = required('WHATSAPP_PHONE_NUMBER_ID');
  const apiVersion = process.env.WHATSAPP_API_VERSION?.trim() || 'v23.0';
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim() || 'new_website_enquiry';
  const language = process.env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || 'en';
  const values = [
    enquiry.fullName,
    enquiry.companyName,
    enquiry.phone,
    enquiry.email,
    enquiry.service,
    enquiry.message,
    new Date(enquiry.submittedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }),
    enquiry.source,
  ];

  const response = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: recipient,
      type: 'template',
      template: {
        name: templateName,
        language: { code: language },
        components: [{ type: 'body', parameters: values.map((text) => ({ type: 'text', text })) }],
      },
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) throw new Error(`WhatsApp API returned status ${response.status}.`);
}
