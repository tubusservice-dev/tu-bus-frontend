/**
 * Store listings of the native apps and the device detection behind
 * `/download`, the link printed on QR codes and shared in campaigns.
 *
 * The QR codes are printed and encode `https://www.tubusexpress.com/download`,
 * so that URL must keep working for as long as the printed material exists.
 */

export type MobileStore = 'android' | 'ios';

export const STORE_URLS: Record<MobileStore, string> = {
  android: 'https://play.google.com/store/apps/details?id=com.tubusexpress.app',
  // No country segment: Apple sends each visitor to their own storefront.
  ios: 'https://apps.apple.com/app/id6783843561',
};

/**
 * Which store a browser belongs to, or `null` when it is not a phone or
 * tablet we publish for (desktop, unknown devices).
 *
 * iPadOS 13+ identifies itself as a Mac, so a "Macintosh" with a touch
 * screen is treated as an iPad: no Mac has `maxTouchPoints > 1`.
 */
export function detectMobileStore(userAgent: string, maxTouchPoints = 0): MobileStore | null {
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios';
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return 'ios';
  return null;
}
