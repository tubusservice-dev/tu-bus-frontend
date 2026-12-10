import { Coordinates } from '@models/branch.model';

/**
 * "lat, lng" as Google Maps copies it. Spaces around the numbers and the comma,
 * and wrapping parentheses, are accepted because pasting often brings them along.
 */
const COORDINATES_REGEX = /^\(?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)?$/;

/** The pair written in `raw`, or null when the text is not a "lat, lng" pair. */
export function parseCoordinates(raw: string | null | undefined): Coordinates | null {
  const match = COORDINATES_REGEX.exec((raw ?? '').trim());
  if (!match) return null;
  return { latitude: Number(match[1]), longitude: Number(match[2]) };
}

/** Whether the pair is a real place: latitude within ±90 and longitude within ±180. */
export function isWithinEarthRange({ latitude, longitude }: Coordinates): boolean {
  return Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;
}
