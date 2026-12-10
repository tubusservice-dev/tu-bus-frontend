import { toVenezuelanLocal } from './phone.util';

describe('toVenezuelanLocal', () => {
  it('turns local and international mobiles into the local form', () => {
    expect(toVenezuelanLocal('04141234567')).toBe('04141234567');
    expect(toVenezuelanLocal('+584141234567')).toBe('04141234567');
    expect(toVenezuelanLocal('+58 414-123 4567')).toBe('04141234567');
  });

  it('returns empty text for a number it cannot read', () => {
    expect(toVenezuelanLocal('02121234567')).toBe('');
  });
});
