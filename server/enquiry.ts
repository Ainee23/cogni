export const SERVICES = [
  'AI Training for Employees',
  'Business Automation',
  'Sales Training',
  'Advanced Excel Training',
  'Power BI Training',
  'Mental Wellness Programs',
  'General Consultation',
] as const;

export interface EnquiryInput {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  service: (typeof SERVICES)[number];
  message: string;
  source: 'Coggnisphere Website';
  submittedAt: string;
}

type RawBody = Record<string, unknown>;

const clean = (value: unknown, max: number) =>
  typeof value === 'string'
    ? [...value].map((character) => {
        const code = character.charCodeAt(0);
        return character === '<' || character === '>' || code < 32 || code === 127 ? ' ' : character;
      }).join('').replace(/\s+/g, ' ').trim().slice(0, max)
    : '';

export function validateEnquiry(value: unknown):
  | { success: true; data: EnquiryInput }
  | { success: false; errors: Record<string, string> } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { success: false, errors: { form: 'Invalid request body.' } };
  }

  const body = value as RawBody;
  if (clean(body.website, 200)) {
    return { success: false, errors: { form: 'Invalid submission.' } };
  }

  const fullName = clean(body.fullName, 100);
  const companyName = clean(body.companyName, 150);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 254).toLowerCase();
  const service = clean(body.service, 80);
  const message = clean(body.message, 2000);
  const errors: Record<string, string> = {};

  if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (companyName.length < 2) errors.companyName = 'Please enter your company name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid work email.';
  if (!/^[+()\d\s-]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!SERVICES.includes(service as (typeof SERVICES)[number])) {
    errors.service = 'Please select a valid service.';
  }
  if (message.length < 10) errors.message = 'Please provide at least 10 characters.';

  if (Object.keys(errors).length) return { success: false, errors };
  return {
    success: true,
    data: {
      fullName,
      companyName,
      phone,
      email,
      service: service as EnquiryInput['service'],
      message,
      source: 'Coggnisphere Website',
      submittedAt: new Date().toISOString(),
    },
  };
}
