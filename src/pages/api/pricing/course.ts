import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabaseClient';
import {
  validateCountry,
  SUPPORTED_COUNTRIES,
  buildFallbackPricing,
} from '@/utils/countryDetection';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { courseId, country: rawCountry } = req.query;

    if (!courseId) {
      return res.status(400).json({ error: 'Course ID is required' });
    }

    // Cookie is authoritative: normalize 'IN' -> 'IN', all other valid countries -> 'EU' (EUR).
    // Query param is only used when no valid cookie exists, and must be valid.
    const cookieCountry = validateCountry(req.cookies.user_country);
    const validatedQuery = validateCountry(rawCountry as string | undefined);
    const hasQueryCountry = rawCountry !== undefined;
    const countryCode = cookieCountry || validatedQuery || 'IN';

    // Reject explicitly provided but invalid query params to prevent manipulation
    if (hasQueryCountry && !validatedQuery && !cookieCountry) {
      return res.status(400).json({ error: 'Invalid country code' });
    }

    // Final safety: ensure resolved country is supported
    if (!SUPPORTED_COUNTRIES[countryCode]) {
      return res.status(400).json({ error: 'Invalid country code' });
    }

    // Vary by Cookie so CDN/proxies never serve one country's prices to another.
    res.setHeader('Vary', 'Cookie');
    res.setHeader('Cache-Control', 'private, max-age=0, must-revalidate');

    // Try to get country-specific pricing configured in admin/courses
    const { data: pricingData, error: pricingError } = await supabase
      .from('course_pricing')
      .select('*')
      .eq('course_id', courseId)
      .eq('country_code', countryCode)
      .eq('is_active', true)
      .single();

    if (!pricingError && pricingData) {
      return res.status(200).json({
        pricing: {
          price: pricingData.price,
          originalPrice: pricingData.original_price,
          currency: pricingData.currency,
          symbol: getCurrencySymbol(pricingData.currency),
        }
      });
    }

    // For non-India countries without an explicit row (e.g. US/GB missing),
    // try the configured EU row before falling back to converted EUR.
    if (countryCode !== 'IN' && countryCode !== 'EU') {
      const { data: euPricingData, error: euPricingError } = await supabase
        .from('course_pricing')
        .select('*')
        .eq('course_id', courseId)
        .eq('country_code', 'EU')
        .eq('is_active', true)
        .single();

      if (!euPricingError && euPricingData) {
        return res.status(200).json({
          pricing: {
            price: euPricingData.price,
            originalPrice: euPricingData.original_price,
            currency: euPricingData.currency,
            symbol: getCurrencySymbol(euPricingData.currency),
          }
        });
      }
    }

    // Fallback pricing: INR for India ('IN'), EUR for all other countries ('EU').
    const { data: courseData, error: courseError } = await supabase
      .from('courses')
      .select('price, original_price')
      .eq('id', courseId)
      .single();

    if (courseError || !courseData) {
      return res.status(404).json({ error: 'Course not found' });
    }

    return res.status(200).json({
      pricing: buildFallbackPricing(courseData.price, courseData.original_price, countryCode),
    });

  } catch (error: unknown) {
    console.error('Error fetching pricing:', error);
    return res.status(500).json({ error: 'Failed to fetch pricing' });
  }
}

function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    'USD': '$',
    'GBP': '£',
    'EUR': '€',
    'INR': '₹',
  };
  return symbols[currency] || '₹';
}
