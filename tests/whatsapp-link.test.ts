import { afterEach, describe, expect, it } from 'vitest';
import { handler } from '../netlify/functions/whatsapp-link.js';

const originalRecipient = process.env.WHATSAPP_RECIPIENT_1;
afterEach(() => { process.env.WHATSAPP_RECIPIENT_1 = originalRecipient; });

describe('WhatsApp public link', () => {
  it('uses recipient 1 from the server environment', async () => {
    process.env.WHATSAPP_RECIPIENT_1 = '919876543210';
    const response = await handler({ httpMethod: 'GET' } as never, {} as never);
    expect(response).toBeDefined();
    if (response) expect(JSON.parse(response.body || '{}').url).toBe('https://wa.me/919876543210');
  });

  it('does not return a link for invalid configuration', async () => {
    process.env.WHATSAPP_RECIPIENT_1 = 'ADD_FIRST_NUMBER_HERE';
    const response = await handler({ httpMethod: 'GET' } as never, {} as never);
    expect(response?.statusCode).toBe(503);
  });
});
