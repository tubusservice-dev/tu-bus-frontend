import { isWithinEarthRange, parseCoordinates } from './coordinates.util';

describe('parseCoordinates', () => {
  it('reads the pair as Google Maps copies it', () => {
    expect(parseCoordinates('10.4806, -66.9036')).toEqual({ latitude: 10.4806, longitude: -66.9036 });
  });

  it('accepts missing or extra spaces and wrapping parentheses', () => {
    expect(parseCoordinates('10.4806,-66.9036')).toEqual({ latitude: 10.4806, longitude: -66.9036 });
    expect(parseCoordinates('  10.4806 ,  -66.9036  ')).toEqual({ latitude: 10.4806, longitude: -66.9036 });
    expect(parseCoordinates('(10.4806, -66.9036)')).toEqual({ latitude: 10.4806, longitude: -66.9036 });
  });

  it('rejects text that is not a single "lat, lng" pair', () => {
    expect(parseCoordinates('')).toBeNull();
    expect(parseCoordinates(null)).toBeNull();
    expect(parseCoordinates('10.4806')).toBeNull();
    expect(parseCoordinates('10,4806 -66,9036')).toBeNull();
    expect(parseCoordinates('10.48, -66.90, 3')).toBeNull();
    expect(parseCoordinates(`10°28'50.2"N 66°54'13.0"W`)).toBeNull();
  });
});

describe('isWithinEarthRange', () => {
  it('accepts the limits and refuses beyond them', () => {
    expect(isWithinEarthRange({ latitude: 90, longitude: -180 })).toBeTrue();
    expect(isWithinEarthRange({ latitude: 90.1, longitude: 0 })).toBeFalse();
    expect(isWithinEarthRange({ latitude: 0, longitude: 180.5 })).toBeFalse();
  });
});
