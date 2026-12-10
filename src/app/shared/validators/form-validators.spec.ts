import { FormControl } from '@angular/forms';
import {
  coordinatesValidator, requiredTrimmedValidator, trimmedMinLengthValidator,
} from './form-validators';

describe('requiredTrimmedValidator', () => {
  const validate = (value: string | null) => requiredTrimmedValidator(new FormControl(value));

  it('treats empty, spaces-only and null as missing', () => {
    expect(validate('')).toEqual({ required: true });
    expect(validate('   ')).toEqual({ required: true });
    expect(validate(null)).toEqual({ required: true });
  });

  it('accepts real text', () => {
    expect(validate(' Chacao ')).toBeNull();
  });
});

describe('trimmedMinLengthValidator', () => {
  const validate = (value: string) => trimmedMinLengthValidator(2)(new FormControl(value));

  it('measures the text without its surrounding spaces', () => {
    expect(validate(' a ')).toEqual({ minlength: { requiredLength: 2, actualLength: 1 } });
    expect(validate(' ab ')).toBeNull();
  });

  it('leaves empty text to the required validator', () => {
    expect(validate('  ')).toBeNull();
  });
});

describe('coordinatesValidator', () => {
  const validate = (value: string | null) => coordinatesValidator(new FormControl(value));

  it('lets an empty field through, since coordinates are optional', () => {
    expect(validate('')).toBeNull();
    expect(validate('   ')).toBeNull();
    expect(validate(null)).toBeNull();
  });

  it('accepts a valid pair', () => {
    expect(validate('10.4806, -66.9036')).toBeNull();
  });

  it('flags a malformed pair as a format error', () => {
    expect(validate('10,4806 -66,9036')).toEqual({ coordinatesFormat: true });
  });

  it('flags an impossible place as a range error', () => {
    expect(validate('104.806, -66.9036')).toEqual({ coordinatesRange: true });
  });
});
