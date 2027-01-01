export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

const UTM_STORAGE_KEY = 'itwala_utm_params';
const UTM_COOKIE_NAME = 'itwala_utm';
const UTM_COOKIE_DAYS = 30;
const UTM_KEYS: Array<keyof UtmParams> = ['utm_source', 'utm_medium', 'utm_campaign'];

const sanitizeUtmValue = (value: string | null | undefined): string | undefined => {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, 150);
  return trimmed.length > 0 ? trimmed : undefined;
};

const readCookie = (name: string): string | undefined => {
  if (typeof document === 'undefined') return undefined;
  const prefix = `${name}=`;
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  if (!match) return undefined;
  try {
    return decodeURIComponent(match.slice(prefix.length));
  } catch {
    return undefined;
  }
};

const writeUtmCookie = (params: UtmParams): void => {
  if (typeof document === 'undefined') return;
  const expires = new Date();
  expires.setDate(expires.getDate() + UTM_COOKIE_DAYS);
  const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
  const encoded = encodeURIComponent(JSON.stringify(params));
  document.cookie = `${UTM_COOKIE_NAME}=${encoded}; expires=${expires.toUTCString()}; path=/; SameSite=Lax${secureFlag}`;
};

export const getStoredUtmParams = (): UtmParams => {
  if (typeof window === 'undefined') return {};

  // Prefer sessionStorage first
  try {
    const rawSession = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (rawSession) {
      const parsed = JSON.parse(rawSession) as UtmParams;
      return {
        utm_source: sanitizeUtmValue(parsed.utm_source),
        utm_medium: sanitizeUtmValue(parsed.utm_medium),
        utm_campaign: sanitizeUtmValue(parsed.utm_campaign),
      };
    }
  } catch {
    // Ignore storage read errors
  }

  // Fallback to first-party cookie
  try {
    const rawCookie = readCookie(UTM_COOKIE_NAME);
    if (rawCookie) {
      const parsed = JSON.parse(rawCookie) as UtmParams;
      return {
        utm_source: sanitizeUtmValue(parsed.utm_source),
        utm_medium: sanitizeUtmValue(parsed.utm_medium),
        utm_campaign: sanitizeUtmValue(parsed.utm_campaign),
      };
    }
  } catch {
    // Ignore cookie parse errors
  }

  return {};
};

/**
 * Reads utm_source, utm_medium, and utm_campaign from the current URL
 * and persists them in sessionStorage and a first-party cookie.
 * Existing stored values are preserved when the current URL has no UTM params.
 */
export const captureUtmParams = (search?: string): UtmParams => {
  if (typeof window === 'undefined') return {};

  const queryString = search ?? window.location.search;
  const searchParams = new URLSearchParams(queryString);
  const incoming: UtmParams = {};
  let hasIncoming = false;

  for (const key of UTM_KEYS) {
    const val = sanitizeUtmValue(searchParams.get(key));
    if (val) {
      incoming[key] = val;
      hasIncoming = true;
    }
  }

  if (!hasIncoming) {
    return getStoredUtmParams();
  }

  const merged: UtmParams = {
    ...getStoredUtmParams(),
    ...incoming,
  };

  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  writeUtmCookie(merged);
  return merged;
};
