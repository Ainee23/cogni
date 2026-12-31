import { describe, expect, it } from 'vitest';
import { validateEnquiry } from '../server/enquiry.js';

const valid = {
  fullName: 'Aarav Mehta',
  companyName: 'Example Private Limited',
  phone: '+91 98765 43210',
  email: 'aarav@example.in',
  service: 'Business Automation',
  message: 'We want to automate repetitive customer follow-up work.',
  website: '',
};

describe('validateEnquiry', () => {
  it('accepts and sanitizes a valid enquiry', () => {
    const result = validateEnquiry({ ...valid, fullName: '  Aarav <Mehta>  ' });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe('Aarav Mehta');
      expect(result.data.source).toBe('Coggnisphere Website');
    }
  });

  it('rejects invalid fields', () => {
    const result = validateEnquiry({ ...valid, email: 'invalid', phone: '12', service: 'Other' });
    expect(result.success).toBe(false);
    if (!result.success) expect(Object.keys(result.errors)).toEqual(expect.arrayContaining(['email', 'phone', 'service']));
  });

  it('rejects honeypot submissions', () => {
    const result = validateEnquiry({ ...valid, website: 'spam.example' });
    expect(result.success).toBe(false);
  });

  it('limits the business challenge to 2000 characters', () => {
    const result = validateEnquiry({ ...valid, message: 'x'.repeat(2500) });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.message).toHaveLength(2000);
  });
});
