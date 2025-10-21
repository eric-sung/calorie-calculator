'use client';

import { GoogleAnalytics as GoogleAnalyticsComponent } from '@next/third-parties/google';
import { appConfig } from '@/config/app.config';

export function GoogleAnalytics() {
  const { googleAnalytics, adsense } = appConfig;

  return (
    <>
      {googleAnalytics.measurementId && (
        <GoogleAnalyticsComponent gaId={googleAnalytics.measurementId} />
      )}
      {adsense.clientId && (
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.clientId}`}
          crossOrigin="anonymous"
        />
      )}
    </>
  );
}
