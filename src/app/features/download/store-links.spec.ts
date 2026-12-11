import { detectMobileStore, STORE_URLS } from './store-links';

const UA = {
  androidChrome:
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  androidInstagram:
    'Mozilla/5.0 (Linux; Android 13; SM-A546E Build/TP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0.0.0 Mobile Safari/537.36 Instagram 350.0.0.0',
  iphoneSafari:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  ipadLegacy:
    'Mozilla/5.0 (iPad; CPU OS 12_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1 Mobile/15E148 Safari/604.1',
  macSafari:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  windowsChrome:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
};

describe('detectMobileStore', () => {
  it('sends Android browsers and in-app webviews to Google Play', () => {
    expect(detectMobileStore(UA.androidChrome)).toBe('android');
    expect(detectMobileStore(UA.androidInstagram)).toBe('android');
  });

  it('sends iPhone and iPad to the App Store', () => {
    expect(detectMobileStore(UA.iphoneSafari, 5)).toBe('ios');
    expect(detectMobileStore(UA.ipadLegacy, 5)).toBe('ios');
  });

  it('treats a touch "Macintosh" as an iPad (iPadOS 13+ desktop user agent)', () => {
    expect(detectMobileStore(UA.macSafari, 5)).toBe('ios');
  });

  it('does not redirect desktop browsers', () => {
    expect(detectMobileStore(UA.macSafari, 0)).toBeNull();
    expect(detectMobileStore(UA.windowsChrome, 0)).toBeNull();
    // Touch-screen Windows laptops report touch points but are not phones.
    expect(detectMobileStore(UA.windowsChrome, 10)).toBeNull();
    expect(detectMobileStore('')).toBeNull();
  });
});

describe('STORE_URLS', () => {
  it('points to the published listings of com.tubusexpress.app', () => {
    expect(STORE_URLS.android).toBe(
      'https://play.google.com/store/apps/details?id=com.tubusexpress.app',
    );
    expect(STORE_URLS.ios).toBe('https://apps.apple.com/app/id6783843561');
  });
});
