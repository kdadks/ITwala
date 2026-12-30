// Country detection and currency utilities

import type { NextRequest } from 'next/server';

export interface CountryInfo {
  code: string;
  currency: string;
  symbol: string;
  name: string;
}

export interface CountryResolution {
  country: string;
  detected: boolean;
  source: 'cookie' | 'cloudflare' | 'vercel' | 'netlify' | 'default';
}

export interface RawRequest {
  cookies: Record<string, string>;
  headers: Record<string, string | string[] | undefined>;
}

export const SUPPORTED_COUNTRIES: Record<string, CountryInfo> = {
  US: { code: 'US', currency: 'USD', symbol: '$', name: 'United States' },
  GB: { code: 'GB', currency: 'GBP', symbol: '£', name: 'United Kingdom' },
  EU: { code: 'EU', currency: 'EUR', symbol: '€', name: 'European Union' },
  IN: { code: 'IN', currency: 'INR', symbol: '₹', name: 'India' },
};

export const DEFAULT_COUNTRY = 'IN';
export const INTERNATIONAL_COUNTRY = 'EU';

// EU country codes mapped to the shared 'EU' pricing bucket configured in admin/courses
const EU_COUNTRY_CODES = new Set([
  'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'GR', 'IE',
  'FI', 'SE', 'DK', 'PL', 'CZ', 'RO', 'HU', 'BG', 'HR', 'CY',
  'EE', 'LV', 'LT', 'LU', 'MT', 'SK', 'SI',
]);

// Default INR → EUR fallback rate used only when a course has no active EU row in course_pricing.
// Can be overridden via INR_TO_EUR_RATE env variable.
const DEFAULT_INR_TO_EUR_RATE = 0.011;

// Placeholder/unknown geo codes emitted by CDNs (Cloudflare, etc.)
const UNKNOWN_GEO_CODES = new Set(['XX', 'T1', 'ZZ']);

function isValidIsoCountryCode(raw: string): boolean {
  const upper = raw.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return false;
  return !UNKNOWN_GEO_CODES.has(upper);
}

/**
 * Normalize any valid ISO 3166-1 alpha-2 country code to our admin pricing buckets:
 * - 'IN' -> 'IN' (INR)
 * - 'US' -> 'US' (USD, configured in admin/courses; falls back to EU/EUR if absent)
 * - 'GB' -> 'GB' (GBP, configured in admin/courses; falls back to EU/EUR if absent)
 * - EU member states & 'EU' -> 'EU' (EUR)
 * - Every other valid country code -> 'EU' (EUR)
 */
function normalizeCountryCode(code: string): string {
  const upper = code.trim().toUpperCase();
  if (upper === 'IN' || upper === 'US' || upper === 'GB' || upper === 'EU') return upper;
  if (EU_COUNTRY_CODES.has(upper)) return 'EU';
  return INTERNATIONAL_COUNTRY;
}

/**
 * Validate a raw country code and return the normalized pricing country ('IN' or 'EU'), or null.
 * Only India resolves to 'IN'; all other valid 2-letter country codes resolve to 'EU' (Euro).
 */
export function validateCountry(raw?: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const upper = raw.trim().toUpperCase();
  if (!isValidIsoCountryCode(upper)) return null;
  return normalizeCountryCode(upper);
}

function getHeader(raw: Record<string, string | string[] | undefined>, name: string): string | undefined {
  const lower = name.toLowerCase();
  const value = raw[name] ?? raw[lower];
  if (Array.isArray(value)) return value[0];
  return value ?? undefined;
}

function getCookie(raw: Record<string, string>, name: string): string | undefined {
  return raw[name];
}

function decodeNetlifyGeoCountry(headerValue?: string): string | undefined {
  if (!headerValue) return undefined;
  try {
    const decoded =
      typeof Buffer !== 'undefined'
        ? Buffer.from(headerValue, 'base64').toString('utf8')
        : atob(headerValue);
    const parsed = JSON.parse(decoded);
    return parsed?.country?.code;
  } catch {
    return undefined;
  }
}

/**
 * Resolve country from a normalized request object.
 * Works with both Next.js App Router (NextRequest) and Pages Router (IncomingMessage).
 * Priority: existing cookie → Cloudflare header → Vercel header → Netlify header → default.
 * Rule: India ('IN') -> INR; every other detected country -> 'EU' (EUR).
 */
export function resolveCountryFromRequest(req: RawRequest): CountryResolution {
  // 1. Existing user_country cookie
  const cookie = validateCountry(getCookie(req.cookies, 'user_country'));
  if (cookie) {
    return { country: cookie, detected: true, source: 'cookie' };
  }

  // 2. Cloudflare cf-ipcountry
  const cf = validateCountry(getHeader(req.headers, 'cf-ipcountry'));
  if (cf) {
    return { country: cf, detected: true, source: 'cloudflare' };
  }

  // 3. Vercel x-vercel-ip-country
  const vercel = validateCountry(getHeader(req.headers, 'x-vercel-ip-country'));
  if (vercel) {
    return { country: vercel, detected: true, source: 'vercel' };
  }

  // 4. Netlify geo headers (x-country or base64-encoded x-nf-geo)
  const netlifyCountry =
    validateCountry(getHeader(req.headers, 'x-country')) ||
    validateCountry(decodeNetlifyGeoCountry(getHeader(req.headers, 'x-nf-geo')));
  if (netlifyCountry) {
    return { country: netlifyCountry, detected: true, source: 'netlify' };
  }

  // 5. Safe fallback — not a detection, so we avoid persisting a sticky cookie
  return { country: DEFAULT_COUNTRY, detected: false, source: 'default' };
}

/**
 * Adapter for Next.js App Router / Middleware (NextRequest).
 */
export function fromNextRequest(req: NextRequest): RawRequest {
  const cookies: Record<string, string> = {};
  req.cookies.getAll().forEach((c) => {
    cookies[c.name] = c.value;
  });

  const headers: Record<string, string | string[] | undefined> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });

  return { cookies, headers };
}

/**
 * Adapter for Next.js Pages Router getServerSideProps (IncomingMessage).
 */
export function fromPagesReq(req: any): RawRequest {
  const cookies: Record<string, string> = {};
  const cookieHeader = req.headers?.cookie;
  if (cookieHeader) {
    cookieHeader.split(';').forEach((c: string) => {
      const idx = c.indexOf('=');
      if (idx === -1) return;
      const name = c.slice(0, idx).trim();
      const value = c.slice(idx + 1).trim();
      if (name) cookies[name] = value;
    });
  }

  return { cookies, headers: req.headers || {} };
}

/**
 * Return true if the browser already has a valid `user_country` cookie.
 */
export function hasCountryCookie(): boolean {
  if (typeof window === 'undefined') return false;

  const cookies = document.cookie.split(';');
  const countryCookie = cookies.find(c => c.trim().startsWith('user_country='));
  if (!countryCookie) return false;

  const rawCountry = countryCookie.slice(countryCookie.indexOf('=') + 1).trim();
  return validateCountry(decodeURIComponent(rawCountry)) !== null;
}

/**
 * Get country code from cookies (client-side).
 * Returns 'IN' for India, 'EU' for any other valid country code,
 * or DEFAULT_COUNTRY ('IN') when no valid cookie exists.
 */
export function getCountryFromCookie(): string {
  if (typeof window === 'undefined') return DEFAULT_COUNTRY;

  const cookies = document.cookie.split(';');
  const countryCookie = cookies.find(c => c.trim().startsWith('user_country='));

  if (countryCookie) {
    const rawCountry = countryCookie.slice(countryCookie.indexOf('=') + 1).trim();
    const validated = validateCountry(decodeURIComponent(rawCountry));
    if (validated) {
      return validated;
    }
  }

  return DEFAULT_COUNTRY;
}

/**
 * Set country code in cookie (client-side).
 * Normalizes 'IN' -> 'IN' and any other valid country code -> 'EU'.
 */
export function setCountryInCookie(countryCode: string) {
  if (typeof window === 'undefined') return;

  const normalized = validateCountry(countryCode);
  if (!normalized) return;

  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);

  document.cookie = `user_country=${normalized}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

/**
 * Detect country from IP address.
 *
 * Production: goes through our server-side route which reads CDN geo headers / IP lookup.
 * Local dev: the server sees 127.0.0.1 so can't determine the real country.
 *   In that case we fall back to calling ipapi.co directly from the browser,
 *   which uses the user's real public IP.
 */
export async function detectCountryFromIP(): Promise<string | null> {
  try {
    const response = await fetch('/api/analytics/get-country');
    if (response.ok) {
      const data = await response.json();
      const serverCode = validateCountry(data.countryCode);
      if (serverCode) {
        return serverCode;
      }
    }

    // Fallback to direct browser-side IP lookup (useful for local dev / when server
    // has no CDN geo headers and cannot resolve the client's public IP).
    try {
      const ipRes = await fetch('https://ipapi.co/json/', {
        signal: AbortSignal.timeout(3000),
        headers: { 'User-Agent': 'ITWala-Academy/1.0' },
      });
      if (ipRes.ok) {
        const ipData = await ipRes.json();
        const clientCode = validateCountry(ipData.country_code);
        if (clientCode) {
          return clientCode;
        }
      }
    } catch {
      // ipapi.co unreachable
    }

    return null;
  } catch (error) {
    console.error('Error detecting country:', error);
    return null;
  }
}

/**
 * Build fallback pricing (in smallest currency unit: paise / cents) when a course
 * has no active row in `course_pricing` for the resolved country.
 * - 'IN' -> INR (₹)
 * - any other country ('EU') -> EUR (€)
 */
export function buildFallbackPricing(
  priceInInr: number,
  originalPriceInInr?: number | null,
  countryCode: string = DEFAULT_COUNTRY
): { price: number; originalPrice?: number; currency: string; symbol: string } {
  const normalized = validateCountry(countryCode) || DEFAULT_COUNTRY;

  if (normalized === 'IN') {
    return {
      price: Math.round(priceInInr * 100),
      originalPrice:
        originalPriceInInr != null ? Math.round(originalPriceInInr * 100) : undefined,
      currency: 'INR',
      symbol: '₹',
    };
  }

  const parsedEnvRate =
    typeof process !== 'undefined' && process.env?.INR_TO_EUR_RATE
      ? parseFloat(process.env.INR_TO_EUR_RATE)
      : NaN;
  const rate =
    Number.isFinite(parsedEnvRate) && parsedEnvRate > 0
      ? parsedEnvRate
      : DEFAULT_INR_TO_EUR_RATE;

  const toEurCents = (inrAmount: number) => Math.max(0, Math.round(inrAmount * rate)) * 100;

  return {
    price: toEurCents(priceInInr),
    originalPrice:
      originalPriceInInr != null ? toEurCents(originalPriceInInr) : undefined,
    currency: 'EUR',
    symbol: '€',
  };
}

/**
 * Get country info (with fallback)
 */
export function getCountryInfo(countryCode?: string): CountryInfo {
  const code = countryCode || getCountryFromCookie();
  return SUPPORTED_COUNTRIES[code] || SUPPORTED_COUNTRIES[DEFAULT_COUNTRY];
}

/**
 * Format price with currency symbol
 */
export function formatPrice(price: number, currency: string): string {
  const country = Object.values(SUPPORTED_COUNTRIES).find(c => c.currency === currency);
  const symbol = country?.symbol || '₹';

  // Convert from smallest unit (cents/pence) to main unit
  const amount = price / 100;

  // Format with proper decimals
  return `${symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Get course price for user's country
 */
export async function getCoursePrice(courseId: string, countryCode?: string): Promise<{
  price: number;
  originalPrice?: number;
  currency: string;
  symbol: string;
} | null> {
  try {
    const country = countryCode || getCountryFromCookie();

    const response = await fetch(`/api/pricing/course?courseId=${courseId}&country=${country}`);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.pricing;
  } catch (error) {
    console.error('Error fetching course price:', error);
    return null;
  }
}
