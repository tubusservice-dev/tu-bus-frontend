import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { PlatformService } from '@platform/platform.service';

/**
 * Inside the native app there is nothing to download. App Links and
 * Universal Links hand every `www.tubusexpress.com` URL to an installed
 * app, so scanning the QR on a phone that already has it lands here.
 */
export const downloadGuard: CanActivateFn = () =>
  inject(PlatformService).isNative() ? inject(Router).parseUrl('/') : true;
