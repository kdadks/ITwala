import { useEffect, useMemo, useRef } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { trackEvent } from '@/utils/analytics';
import { getStoredUtmParams } from '@/utils/utm';

interface BookingEmbedProps {
  bookingUrl: string;
  sourcePage?: string;
}

/**
 * Renders an inline Cal.com or Calendly iframe when NEXT_PUBLIC_BOOKING_URL is provided.
 * Passes stored UTM params into the embed URL and emits consent-gated
 * booking_started / booking_confirmed events via postMessage listeners.
 */
const BookingEmbed: React.FC<BookingEmbedProps> = ({
  bookingUrl,
  sourcePage = '/book-consultation',
}) => {
  const supabase = useSupabaseClient();
  const startedRef = useRef(false);
  const confirmedRef = useRef(false);

  const isCalendly = /calendly\.com/i.test(bookingUrl);
  const isCalCom = /cal\.com/i.test(bookingUrl);

  const embedSrc = useMemo(() => {
    try {
      const url = new URL(bookingUrl);
      const utm = getStoredUtmParams();
      if (utm.utm_source) url.searchParams.set('utm_source', utm.utm_source);
      if (utm.utm_medium) url.searchParams.set('utm_medium', utm.utm_medium);
      if (utm.utm_campaign) url.searchParams.set('utm_campaign', utm.utm_campaign);
      if (isCalCom && !url.searchParams.has('embed')) {
        url.searchParams.set('embed', 'true');
      }
      return url.toString();
    } catch {
      return bookingUrl;
    }
  }, [bookingUrl, isCalCom]);

  useEffect(() => {
    const provider = isCalendly ? 'calendly' : isCalCom ? 'cal_com' : 'external';

    const fireStarted = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      trackEvent(supabase, 'booking_started', {
        provider,
        method: 'inline_embed',
        source_page: sourcePage,
      });
    };

    const fireConfirmed = () => {
      if (confirmedRef.current) return;
      confirmedRef.current = true;
      trackEvent(supabase, 'booking_confirmed', {
        provider,
        method: 'inline_embed',
        source_page: sourcePage,
      });
    };

    const handleMessage = (event: MessageEvent) => {
      // Only handle messages from Cal.com or Calendly origins
      const origin = event.origin || '';
      const isAllowedOrigin =
        /cal\.com$/i.test(origin) || /calendly\.com$/i.test(origin);
      if (!isAllowedOrigin) return;

      const data = event.data;
      if (!data || typeof data !== 'object') return;

      // Calendly events
      const calendlyEvent = (data as { event?: string }).event;
      if (
        calendlyEvent === 'calendly.date_and_time_selected' ||
        calendlyEvent === 'calendly.event_type_viewed'
      ) {
        fireStarted();
      } else if (calendlyEvent === 'calendly.event_scheduled') {
        fireConfirmed();
      }

      // Cal.com events
      const calType = (data as { type?: string }).type;
      if (calType === 'navigatedToBooker' || calType === '__dateSelected') {
        fireStarted();
      } else if (
        calType === 'bookingSuccessful' ||
        calType === 'bookingSuccessfulV2'
      ) {
        fireConfirmed();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [supabase, sourcePage, isCalendly, isCalCom]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
      <iframe
        src={embedSrc}
        title="Schedule a 30-Minute Consultation"
        className="w-full min-h-[680px] border-0"
        loading="lazy"
        allow="camera; microphone; fullscreen"
      />
    </div>
  );
};

export default BookingEmbed;
