import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendWhatsAppNotification } from '../server/whatsapp.js';

const enquiry = {
  fullName: 'Aarav Mehta', companyName: 'Example Pvt Ltd', phone: '919876543210',
  email: 'aarav@example.in', service: 'Business Automation' as const,
  message: 'Automate customer follow-up workflows.', source: 'Coggnisphere Website' as const,
  submittedAt: '2026-07-21T10:00:00.000Z',
};

afterEach(() => vi.unstubAllGlobals());

describe('sendWhatsAppNotification', () => {
  it('sends the configured template with eight variables', async () => {
    process.env.WHATSAPP_ACCESS_TOKEN = 'test-token';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '12345';
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    await sendWhatsAppNotification('919876543210', enquiry);
    const [, request] = fetchMock.mock.calls[0];
    const body = JSON.parse(request.body);
    expect(body.to).toBe('919876543210');
    expect(body.template.name).toBe('new_website_enquiry');
    expect(body.template.components[0].parameters).toHaveLength(8);
    expect(request.headers.Authorization).toBe('Bearer test-token');
  });

  it('rejects recipient numbers that are not digits only', async () => {
    await expect(sendWhatsAppNotification('+91 98765', enquiry)).rejects.toThrow('digits only');
  });
});
