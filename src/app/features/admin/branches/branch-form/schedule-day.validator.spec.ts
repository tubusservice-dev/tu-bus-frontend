import { FormControl, FormGroup } from '@angular/forms';
import { scheduleDayValidator } from './schedule-day.validator';

const dayGroup = (openTime: string, closeTime: string, isClosed = false) =>
  new FormGroup(
    { openTime: new FormControl(openTime), closeTime: new FormControl(closeTime), isClosed: new FormControl(isClosed) },
    { validators: scheduleDayValidator },
  );

describe('scheduleDayValidator', () => {
  it('accepts an open day that closes after it opens', () => {
    expect(dayGroup('08:00', '18:00').errors).toBeNull();
  });

  it('flags a closing time that is not after the opening time', () => {
    expect(dayGroup('18:00', '08:00').errors).toEqual({ timeOrder: true });
    expect(dayGroup('08:00', '08:00').errors).toEqual({ timeOrder: true });
  });

  it('flags an open day with a cleared time', () => {
    expect(dayGroup('', '18:00').errors).toEqual({ timeMissing: true });
    expect(dayGroup('08:00', '').errors).toEqual({ timeMissing: true });
  });

  it('ignores the times of a closed day', () => {
    expect(dayGroup('', '', true).errors).toBeNull();
    expect(dayGroup('18:00', '08:00', true).errors).toBeNull();
  });

  it('re-checks when the day is reopened', () => {
    const group = dayGroup('18:00', '08:00', true);
    group.get('isClosed')!.setValue(false);
    expect(group.errors).toEqual({ timeOrder: true });
  });
});
