import { Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { detectMobileStore, STORE_URLS } from './store-links';

/**
 * `/download`: the single link behind the QR codes.
 *
 * A phone or tablet is sent straight to its store. The page itself stays
 * rendered with both store links because the redirect does not always
 * leave it: Android hands the Play link to the Play Store app and the tab
 * remains open behind it, and desktop browsers are not redirected at all.
 */
@Component({
  selector: 'app-download',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './download.component.html',
  styleUrl: './download.component.scss',
})
export class DownloadComponent {
  private readonly document = inject(DOCUMENT);

  protected readonly storeUrls = STORE_URLS;
  protected readonly store = this.detectStore();

  constructor() {
    if (this.store) {
      // replace() keeps /download out of the history: going back from the
      // store returns to where the visitor came from, not to a redirect loop.
      this.document.location.replace(STORE_URLS[this.store]);
    }
  }

  private detectStore() {
    const nav = this.document.defaultView?.navigator;
    return nav ? detectMobileStore(nav.userAgent, nav.maxTouchPoints) : null;
  }
}
