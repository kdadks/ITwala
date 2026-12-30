import { useState, useEffect } from 'react';
import {
  getCountryFromCookie,
  hasCountryCookie,
  setCountryInCookie,
  detectCountryFromIP,
  validateCountry,
  DEFAULT_COUNTRY,
} from '@/utils/countryDetection';

export function useUserCountry(initialCountry?: string, initialCountryDetected?: boolean) {
  const [userCountry, setUserCountry] = useState<string>(() => {
    // Prefer server-provided initialCountry when explicitly supplied (SSR/SSG)
    const validatedInitial = validateCountry(initialCountry);
    if (validatedInitial) return validatedInitial;
    if (typeof window !== 'undefined') return getCountryFromCookie();
    return DEFAULT_COUNTRY;
  });

  // Sync with cookie on mount, and when no cookie exists and the server did not
  // positively detect a country (e.g. local dev or missing CDN geo headers),
  // detect the visitor's country via IP and persist it to the user_country cookie.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;

    if (hasCountryCookie()) {
      // Cookie is authoritative on the client when no explicit server detection overrides it.
      if (!initialCountryDetected) {
        const cookieCountry = getCountryFromCookie();
        if (!cancelled && cookieCountry !== userCountry) {
          setUserCountry(cookieCountry);
        }
      }
      return;
    }

    // If the server positively detected a country (e.g. from cf-ipcountry / x-nf-geo),
    // persist that to the cookie if missing and avoid an extra IP lookup.
    const validatedInitial = validateCountry(initialCountry);
    if (initialCountryDetected && validatedInitial) {
      setCountryInCookie(validatedInitial);
      if (!cancelled && validatedInitial !== userCountry) {
        setUserCountry(validatedInitial);
      }
      return;
    }

    // No cookie and no positive server detection — detect via IP once and persist.
    detectCountryFromIP().then((detected) => {
      if (cancelled || !detected) return;
      setCountryInCookie(detected);
      setUserCountry(detected);
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCountry, initialCountryDetected]);

  // Re-sync on focus (handles manual cookie updates or selector changes in other tabs).
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;

    const handleFocus = () => {
      if (!hasCountryCookie()) return;
      const cookieCountry = getCountryFromCookie();
      if (!cancelled && cookieCountry !== userCountry) {
        setUserCountry(cookieCountry);
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', handleFocus);
    };
  }, [userCountry]);

  return { userCountry };
}
