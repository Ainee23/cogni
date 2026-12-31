import { describe, expect, it } from 'vitest';
import { classifyDeliveryResults } from '../netlify/functions/enquiries.js';

const ok: PromiseFulfilledResult<void> = { status: 'fulfilled', value: undefined };
const failed: PromiseRejectedResult = { status: 'rejected', reason: new Error('delivery failed') };

describe('WhatsApp delivery outcomes', () => {
  it('reports complete delivery when both sends succeed', () => {
    expect(classifyDeliveryResults([ok, ok])).toBe('complete');
  });

  it('reports partial delivery when either send succeeds', () => {
    expect(classifyDeliveryResults([ok, failed])).toBe('partial');
    expect(classifyDeliveryResults([failed, ok])).toBe('partial');
  });

  it('reports total failure when both sends fail', () => {
    expect(classifyDeliveryResults([failed, failed])).toBe('failed');
  });
});
