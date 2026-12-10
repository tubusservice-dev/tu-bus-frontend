import { AbstractControl, ValidationErrors } from '@angular/forms';

/**
 * Checks one day of a branch schedule. A closed day needs nothing; an open day
 * needs both times (`timeMissing`) and must close after it opens (`timeOrder`).
 * Times are "HH:mm", so comparing the strings compares the times.
 */
export function scheduleDayValidator(group: AbstractControl): ValidationErrors | null {
  if (group.get('isClosed')?.value) return null;
  const openTime: string = group.get('openTime')?.value ?? '';
  const closeTime: string = group.get('closeTime')?.value ?? '';
  if (!openTime || !closeTime) return { timeMissing: true };
  return closeTime > openTime ? null : { timeOrder: true };
}
