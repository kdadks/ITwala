import { useState } from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { Calendar, CheckCircle2, Globe, GraduationCap, ShieldCheck } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import BusinessReviewForm from '@/components/consulting/BusinessReviewForm';
import BookingEmbed from '@/components/consulting/BookingEmbed';
import { trackEvent } from '@/utils/analytics';

const BOOKING_URL = (process.env.NEXT_PUBLIC_BOOKING_URL || '').trim();

const BookConsultationPage: NextPage = () => {
  const supabase = useSupabaseClient();
  const hasBookingEmbed = BOOKING_URL.length > 0;
  const [activeTab, setActiveTab] = useState<'calendar' | 'form'>(
    hasBookingEmbed ? 'calendar' : 'form'
  );

  const handleSelectTab = (tab: 'calendar' | 'form') => {
    setActiveTab(tab);
    if (tab === 'calendar') {
      trackEvent(supabase, 'booking_started', {
        method: 'inline_embed',
        source_page: '/book-consultation',
      });
    }
  };

  return (
    <>
      <SEOHead
        title="Book a 30-Minute Scoping Call | ITWala"
        description="Choose a time to discuss your technology priorities. We will confirm whether a paid health check or advisory engagement fits."
        keywords="book IT consultation Ireland, Business Technology Review, Fractional CTO discovery call"
        canonicalUrl="https://it-wala.com/book-consultation"
      />

      <main>
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-10 md:py-12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Left Info */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px w-10 bg-primary-500" />
                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                      30-Minute Discovery Call
                    </span>
                  </div>
                  <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-4">
                    Book a Business Technology Review
                  </h1>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Share your goals or technology challenges. We will respond within one business day to schedule a focused, no-obligation 30-minute discovery call.
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                    What Happens Next
                  </h2>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span>Unique enquiry reference ID issued immediately upon submission.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span>30-minute discovery call to understand business needs and priorities.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span>Tailored assessment or engagement proposal if there is a strong fit.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Globe className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span>Serving clients across Ireland, United Kingdom, and India.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-accent-50 border border-accent-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 font-semibold text-gray-900 text-sm mb-1">
                    <GraduationCap className="w-4 h-4 text-accent-600" />
                    Looking for AI Courses or Academy Training?
                  </div>
                  <p className="text-xs text-gray-600 mb-3">
                    Explore courses, workshops, internships, and free learning guides on ITWala Academy.
                  </p>
                  <Link
                    href="/academy"
                    className="text-xs font-semibold text-accent-700 hover:underline"
                  >
                    Visit ITWala Academy →
                  </Link>
                </div>
              </div>

              {/* Right Column: optional Cal.com / Calendly embed + custom form */}
              <div className="lg:col-span-7 space-y-4">
                {hasBookingEmbed && (
                  <div className="inline-flex p-1 bg-gray-100 rounded-xl border border-gray-200">
                    <button
                      type="button"
                      onClick={() => handleSelectTab('calendar')}
                      className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                        activeTab === 'calendar'
                          ? 'bg-white text-primary-700 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Book a Time Directly
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('form')}
                      className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                        activeTab === 'form'
                          ? 'bg-white text-primary-700 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Send Enquiry Form
                    </button>
                  </div>
                )}

                {hasBookingEmbed && activeTab === 'calendar' ? (
                  <BookingEmbed
                    bookingUrl={BOOKING_URL}
                    sourcePage="/book-consultation"
                  />
                ) : (
                  <BusinessReviewForm sourcePage="/book-consultation" />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default BookConsultationPage;
