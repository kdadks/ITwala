import {
  resolveCountryFromRequest,
  fromNextRequest,
  fromPagesReq,
  validateCountry,
  buildFallbackPricing,
} from '../../src/utils/countryDetection';

function mockReq(overrides: {
  cookies?: Record<string, string>;
  headers?: Record<string, string | string[] | undefined>;
} = {}): any {
  return {
    cookies: overrides.cookies ?? {},
    headers: overrides.headers ?? {},
  };
}

describe('resolveCountryFromRequest', () => {
  it('preserves admin-configured countries (IN, US, GB, EU) from cookie', () => {
    for (const code of ['IN', 'US', 'GB', 'EU']) {
      const req = mockReq({ cookies: { user_country: code } });
      const result = resolveCountryFromRequest(req);
      expect(result.country).toBe(code);
      expect(result.detected).toBe(true);
      expect(result.source).toBe('cookie');
    }
  });

  it('maps EU member states and other international cookies to EU (Euro)', () => {
    for (const code of ['IE', 'DE', 'FR', 'AU', 'CA', 'JP']) {
      const req = mockReq({ cookies: { user_country: code } });
      const result = resolveCountryFromRequest(req);
      expect(result.country).toBe('EU');
      expect(result.detected).toBe(true);
      expect(result.source).toBe('cookie');
    }
  });

  it('ignores invalid cookie value', () => {
    const req = mockReq({ cookies: { user_country: 'XX' } });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('IN');
    expect(result.detected).toBe(false);
    expect(result.source).toBe('default');
  });

  it('falls back to Cloudflare when no cookie', () => {
    const req = mockReq({
      cookies: {},
      headers: { 'cf-ipcountry': 'IE' },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('EU');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('cloudflare');
  });

  it('preserves US and GB Cloudflare headers for admin pricing lookup', () => {
    for (const code of ['US', 'GB']) {
      const req = mockReq({
        cookies: {},
        headers: { 'cf-ipcountry': code },
      });
      const result = resolveCountryFromRequest(req);
      expect(result.country).toBe(code);
      expect(result.detected).toBe(true);
      expect(result.source).toBe('cloudflare');
    }
  });

  it('maps EU member states and other non-configured Cloudflare codes to EU', () => {
    for (const code of ['DE', 'AU', 'CA', 'SG']) {
      const req = mockReq({
        cookies: {},
        headers: { 'cf-ipcountry': code },
      });
      const result = resolveCountryFromRequest(req);
      expect(result.country).toBe('EU');
      expect(result.detected).toBe(true);
      expect(result.source).toBe('cloudflare');
    }
  });

  it('falls back to Vercel header when no cookie or Cloudflare', () => {
    const req = mockReq({
      cookies: {},
      headers: { 'x-vercel-ip-country': 'GB' },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('GB');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('vercel');
  });

  it('falls back to Netlify x-country header when no cookie, Cloudflare, or Vercel', () => {
    const req = mockReq({
      cookies: {},
      headers: { 'x-country': 'IE' },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('EU');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('netlify');
  });

  it('falls back to Netlify base64 x-nf-geo header', () => {
    const geoPayload = Buffer.from(JSON.stringify({ country: { code: 'US' } })).toString('base64');
    const req = mockReq({
      cookies: {},
      headers: { 'x-nf-geo': geoPayload },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('US');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('netlify');
  });

  it('defaults to IN when no headers and no cookie', () => {
    const req = mockReq({ cookies: {} });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('IN');
    expect(result.detected).toBe(false);
    expect(result.source).toBe('default');
  });

  it('cookie takes precedence over Cloudflare', () => {
    const req = mockReq({
      cookies: { user_country: 'IN' },
      headers: { 'cf-ipcountry': 'US' },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('IN');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('cookie');
  });

  it('Cloudflare IN is detected (not defaulted)', () => {
    const req = mockReq({
      cookies: {},
      headers: { 'cf-ipcountry': 'IN' },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('IN');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('cloudflare');
  });

  it('handles case-insensitive Cloudflare header', () => {
    const req = mockReq({
      cookies: {},
      headers: { 'cf-ipcountry': 'ie' },
    });
    const result = resolveCountryFromRequest(req);
    expect(result.country).toBe('EU');
    expect(result.detected).toBe(true);
  });
});

describe('fromNextRequest adapter', () => {
  it('converts NextRequest cookies and headers', () => {
    const headerEntries: [string, string][] = [
      ['cf-ipcountry', 'GB'],
      ['x-vercel-ip-country', 'IE'],
    ];
    const mockNextRequest = {
      cookies: {
        getAll: () => [{ name: 'user_country', value: 'US' }],
      },
      headers: {
        get: (name: string) => {
          const entry = headerEntries.find(([k]) => k === name);
          return entry ? entry[1] : null;
        },
        forEach: (cb: (value: string, key: string) => void) => {
          headerEntries.forEach(([k, v]) => cb(v, k));
        },
      },
    } as any;

    const raw = fromNextRequest(mockNextRequest);
    expect(raw.cookies['user_country']).toBe('US');
    expect(resolveCountryFromRequest(raw).country).toBe('US');
  });
});

describe('fromPagesReq adapter', () => {
  it('parses cookies from raw cookie header', () => {
    const req = {
      headers: {
        cookie: 'user_country=GB; session=abc123',
      },
    };
    const raw = fromPagesReq(req);
    expect(raw.cookies['user_country']).toBe('GB');
    expect(raw.cookies['session']).toBe('abc123');
  });

  it('resolves country from Pages Router request', () => {
    const req = {
      headers: {
        cookie: '',
        'cf-ipcountry': 'IE',
      },
    };
    const raw = fromPagesReq(req);
    const result = resolveCountryFromRequest(raw);
    expect(result.country).toBe('EU');
    expect(result.detected).toBe(true);
    expect(result.source).toBe('cloudflare');
  });
});

describe('validateCountry', () => {
  it.each(['IN', 'US', 'GB', 'EU'])('accepts %s as-is', (code) => {
    expect(validateCountry(code)).toBe(code);
  });

  it('handles lowercase codes', () => {
    expect(validateCountry('in')).toBe('IN');
    expect(validateCountry('us')).toBe('US');
    expect(validateCountry('gb')).toBe('GB');
  });

  it.each(['DE', 'fr', 'IE', 'AU', 'CA'])('maps %s to EU', (code) => {
    expect(validateCountry(code)).toBe('EU');
  });

  it('rejects unsupported / unknown codes', () => {
    expect(validateCountry('XX')).toBeNull();
    expect(validateCountry('T1')).toBeNull();
    expect(validateCountry('INVALID')).toBeNull();
    expect(validateCountry('')).toBeNull();
    expect(validateCountry(undefined)).toBeNull();
  });
});

describe('buildFallbackPricing', () => {
  it('returns INR in paise for IN', () => {
    const pricing = buildFallbackPricing(2999, 4999, 'IN');
    expect(pricing).toEqual({
      price: 299900,
      originalPrice: 499900,
      currency: 'INR',
      symbol: '₹',
    });
  });

  it('returns EUR in cents for EU and any non-India country', () => {
    for (const code of ['EU', 'IE', 'US', 'GB', 'AU']) {
      const pricing = buildFallbackPricing(10000, 15000, code);
      expect(pricing.currency).toBe('EUR');
      expect(pricing.symbol).toBe('€');
      expect(pricing.price).toBeGreaterThan(0);
      expect(pricing.originalPrice).toBeGreaterThan(pricing.price);
    }
  });
});
