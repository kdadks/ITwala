import { SupabaseClient } from '@supabase/supabase-js';
import {
  insertPageView,
  updatePageViewDuration,
  insertAnalyticsEvent,
} from '@/services/supabaseService';

interface PageViewData {
  page_url: string;
  page_title: string;
  referrer: string;
  country: string;
  city: string;
  region: string;
  device_type: string;
  browser: string;
  os: string;
  screen_resolution: string;
  language: string;
  session_id: string;
  user_agent: string;
}

// Get or create session ID
const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem('analytics_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('analytics_session_id', sessionId);
  }
  return sessionId;
};

// Detect device type
const getDeviceType = (): string => {
  const ua = navigator.userAgent;
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
    return 'mobile';
  }
  return 'desktop';
};

// Detect browser
const getBrowser = (): string => {
  const ua = navigator.userAgent;
  let browser = 'Unknown';

  if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
  else if (ua.indexOf('SamsungBrowser') > -1) browser = 'Samsung Browser';
  else if (ua.indexOf('Opera') > -1 || ua.indexOf('OPR') > -1) browser = 'Opera';
  else if (ua.indexOf('Trident') > -1) browser = 'Internet Explorer';
  else if (ua.indexOf('Edge') > -1) browser = 'Edge (Legacy)';
  else if (ua.indexOf('Edg') > -1) browser = 'Edge (Chromium)';
  else if (ua.indexOf('Chrome') > -1) browser = 'Chrome';
  else if (ua.indexOf('Safari') > -1) browser = 'Safari';

  return browser;
};

// Detect operating system
const getOS = (): string => {
  const ua = navigator.userAgent;
  let os = 'Unknown';

  if (ua.indexOf('Win') > -1) os = 'Windows';
  else if (ua.indexOf('Mac') > -1) os = 'MacOS';
  else if (ua.indexOf('Linux') > -1) os = 'Linux';
  else if (ua.indexOf('Android') > -1) os = 'Android';
  else if (ua.indexOf('like Mac') > -1) os = 'iOS';

  return os;
};

// Get location data from IP (using ipapi.co free API)
const getLocationData = async (): Promise<{ country: string; city: string; region: string }> => {
  try {
    // Check if we have cached location data (valid for 24 hours)
    const cached = localStorage.getItem('user_location');
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      const age = Date.now() - timestamp;
      if (age < 24 * 60 * 60 * 1000) { // 24 hours
        return data;
      }
    }

    // Fetch new location data
    const response = await fetch('https://ipapi.co/json/');
    if (response.ok) {
      const data = await response.json();
      const location = {
        country: data.country_name || 'Unknown',
        city: data.city || 'Unknown',
        region: data.region || 'Unknown',
      };

      // Cache the result
      localStorage.setItem('user_location', JSON.stringify({
        data: location,
        timestamp: Date.now()
      }));

      return location;
    }
  } catch (error) {
    console.error('Error fetching location:', error);
  }

  return { country: 'Unknown', city: 'Unknown', region: 'Unknown' };
};

// Allowed GA4 / analytics event names & PII guard
const BLOCKED_PII_KEYS = new Set([
  'email',
  'work_email',
  'name',
  'first_name',
  'firstname',
  'last_name',
  'lastname',
  'full_name',
  'phone',
  'tel',
  'company',
  'company_name',
  'companyname',
  'message',
  'user_id',
]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export const getGAMeasurementId = (): string =>
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

// Check if analytics consent is given
export const hasAnalyticsConsent = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) return false;
    const prefs = JSON.parse(consent);
    return prefs.analytics === true;
  } catch {
    return false;
  }
};

// Strip any potential personal data keys before sending to analytics
const stripPII = (params?: Record<string, unknown>): Record<string, unknown> => {
  if (!params) return {};
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    if (BLOCKED_PII_KEYS.has(key.toLowerCase())) continue;
    if (typeof value === 'string' && /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)) continue;
    cleaned[key] = value;
  }
  return cleaned;
};

let gaScriptLoaded = false;

/**
 * Load GA4 gtag.js strictly when analytics consent has been granted
 * and NEXT_PUBLIC_GA_MEASUREMENT_ID is configured.
 */
export const loadGA4 = (): boolean => {
  if (typeof window === 'undefined') return false;
  const measurementId = getGAMeasurementId();
  if (!measurementId) return false;

  if (!hasAnalyticsConsent()) {
    window[`ga-disable-${measurementId}`] = true;
    return false;
  }

  window[`ga-disable-${measurementId}`] = false;

  if (gaScriptLoaded || document.getElementById('itwala-ga4-script')) {
    gaScriptLoaded = true;
    return true;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.id = 'itwala-ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
  gaScriptLoaded = true;
  return true;
};

export const disableGA4 = (): void => {
  if (typeof window === 'undefined') return;
  const measurementId = getGAMeasurementId();
  if (measurementId) {
    window[`ga-disable-${measurementId}`] = true;
  }
};

export const trackGAPageView = (pagePath: string): void => {
  if (typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;
  const measurementId = getGAMeasurementId();
  if (!measurementId) return;
  if (!loadGA4() || !window.gtag) return;

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: document.title,
  });
};

export const trackGAEvent = (
  eventName: string,
  params?: Record<string, unknown>
): void => {
  if (typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;

  const safeParams = stripPII(params);
  const measurementId = getGAMeasurementId();
  if (measurementId && loadGA4() && window.gtag) {
    window.gtag('event', eventName, safeParams);
  }
};

// Track page view
export const trackPageView = async (supabase: SupabaseClient): Promise<void> => {
  // Skip tracking outside production
  if (process.env.NODE_ENV !== 'production') {
    return;
  }

  // Skip tracking on localhost (belt-and-suspenders for non-standard NODE_ENV)
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return;
  }

  // Check for analytics consent
  if (!hasAnalyticsConsent()) {
    return;
  }

  try {
    const startTime = Date.now();

    // Get location data
    const location = await getLocationData();

    const sessionId = getSessionId();
    const pageUrl = window.location.pathname;

    const dbData = {
      session_id: sessionId,
      page_url: pageUrl,
      page_title: document.title,
      referrer: document.referrer || 'direct',
      user_agent: navigator.userAgent,
      country: location.country,
      device_type: getDeviceType(),
      browser: getBrowser(),
    };

    await insertPageView(supabase, dbData);

    // Track time on page when user leaves
    const trackTimeOnPage = () => {
      const duration_seconds = Math.round((Date.now() - startTime) / 1000);
      updatePageViewDuration(supabase, sessionId, pageUrl, duration_seconds).catch(
        (err: unknown) => console.error('Error updating page duration:', err)
      );
    };

    window.addEventListener('beforeunload', trackTimeOnPage);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        trackTimeOnPage();
      }
    });
  } catch (error: unknown) {
    console.error('Error in trackPageView:', error);
  }
};

// Track custom event (consent-gated, PII-free, forwards to GA4 + Supabase)
export const trackEvent = async (
  supabase: SupabaseClient,
  eventName: string,
  eventData?: Record<string, unknown>
): Promise<void> => {
  if (!hasAnalyticsConsent()) {
    return;
  }

  const safeData = stripPII(eventData);

  // Forward to GA4 when configured
  trackGAEvent(eventName, safeData);

  // Skip Supabase tracking outside production
  if (process.env.NODE_ENV !== 'production') {
    return;
  }

  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return;
  }

  try {
    await insertAnalyticsEvent(
      supabase,
      eventName,
      safeData,
      window.location.pathname,
      getSessionId()
    );
  } catch (error: unknown) {
    console.error('Error in trackEvent:', error);
  }
};

// Initialize analytics listener
export const initializeAnalytics = () => {
  // Listen for cookie consent updates
  window.addEventListener('cookieConsentUpdated', (event: Event) => {
    const customEvent = event as CustomEvent<{ analytics: boolean }>;
    const prefs = customEvent.detail;
    if (prefs.analytics) {
      // Consent just granted — caller can trigger a fresh trackPageView
    }
  });
};
