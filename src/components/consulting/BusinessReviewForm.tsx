import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import toast from 'react-hot-toast';
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';
import { captureUtmParams, getStoredUtmParams, UtmParams } from '@/utils/utm';

interface BusinessReviewFormData {
  name: string;
  email: string;
  companyName: string;
  country: string;
  jobTitle: string;
  companySize: string;
  serviceInterest: string;
  message: string;
  preferredContact: string;
  privacyConsent: boolean;
  website?: string; // honeypot
}

const SERVICE_OPTIONS = [
  'Fractional CTO',
  'Technology Transformation',
  'Technology Health Check',
  'Programme Recovery',
  'Technology Strategy',
  'Project & Product Development',
  'Other',
];

const COMPANY_SIZES = ['1–10 employees', '11–50 employees', '51–200 employees', '200+ employees'];

interface BusinessReviewFormProps {
  defaultService?: string;
  sourcePage?: string;
}

const BusinessReviewForm: React.FC<BusinessReviewFormProps> = ({
  defaultService = 'Fractional CTO',
  sourcePage,
}) => {
  const router = useRouter();
  const supabase = useSupabaseClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [utmParams, setUtmParams] = useState<UtmParams>({});
  const bookingStartedRef = useRef(false);

  useEffect(() => {
    setUtmParams(captureUtmParams());
  }, [router.asPath]);

  const handleFormFocus = () => {
    if (bookingStartedRef.current) return;
    bookingStartedRef.current = true;
    trackEvent(supabase, 'booking_started', {
      method: 'custom_form',
      source_page: sourcePage || router.asPath || '/book-consultation',
    });
  };

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BusinessReviewFormData>({
    defaultValues: {
      serviceInterest: defaultService,
      country: 'Ireland',
      preferredContact: 'Video Call (30 min)',
      privacyConsent: false,
    },
  });

  useEffect(() => {
    const queryService = typeof router.query.service === 'string' ? router.query.service : null;
    if (queryService && SERVICE_OPTIONS.includes(queryService)) {
      setValue('serviceInterest', queryService);
    } else if (defaultService) {
      setValue('serviceInterest', defaultService);
    }
  }, [router.query.service, defaultService, setValue]);

  const onSubmit = async (data: BusinessReviewFormData) => {
    // Honeypot check
    if (data.website) {
      setSubmittedRef('ITW-RECEIVED');
      return;
    }

    setIsSubmitting(true);
    try {
      const originPage = sourcePage || router.asPath || '/book-consultation';
      const storedUtm = getStoredUtmParams();
      const utmSource =
        (typeof router.query.utm_source === 'string' ? router.query.utm_source : undefined) ||
        storedUtm.utm_source ||
        utmParams.utm_source;
      const utmMedium =
        (typeof router.query.utm_medium === 'string' ? router.query.utm_medium : undefined) ||
        storedUtm.utm_medium ||
        utmParams.utm_medium;
      const utmCampaign =
        (typeof router.query.utm_campaign === 'string' ? router.query.utm_campaign : undefined) ||
        storedUtm.utm_campaign ||
        utmParams.utm_campaign;

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: `Business Technology Review: ${data.serviceInterest}`,
          message: data.message,
          service: 'Consulting',
          consultingType: data.serviceInterest,
          companyName: data.companyName,
          country: data.country,
          jobTitle: data.jobTitle,
          companySize: data.companySize,
          preferredContact: data.preferredContact,
          sourcePage: originPage,
          utmSource,
          utmMedium,
          utmCampaign,
          formType: 'book-consultation',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit enquiry');
      }

      const refId = result.enquiryId || `ITW-${Date.now().toString().slice(-6)}`;
      setSubmittedRef(refId);
      toast.success('Enquiry received! We will respond within 1 business day.');

      // Consent-gated analytics events (never include PII or sensitive business details)
      const eventName =
        data.serviceInterest === 'Project & Product Development'
          ? 'project_enquiry_submit'
          : 'consulting_enquiry_submit';

      trackEvent(supabase, eventName, {
        service_interest: data.serviceInterest,
        country: data.country,
        source_page: originPage,
      });

      trackEvent(supabase, 'booking_confirmed', {
        method: 'custom_form',
        service_interest: data.serviceInterest,
        source_page: originPage,
      });

      if (data.serviceInterest === 'Technology Health Check') {
        trackEvent(supabase, 'health_check_request', {
          method: 'custom_form',
          source_page: originPage,
        });
      }

      reset();
    } catch (err: any) {
      toast.error(err.message || 'Could not send enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-white rounded-2xl border border-green-200 shadow-lg p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank you, Enquiry Received</h3>
        <p className="text-sm text-gray-600 mb-4 max-w-md mx-auto">
          We have logged your Business Technology Review request and will follow up within one business day to schedule your 30-minute discovery call.
        </p>
        <div className="inline-block bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-xs font-mono text-gray-700 mb-6">
          Reference ID: <strong>{submittedRef}</strong>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={handleFormFocus}
      className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 sm:p-8 space-y-5"
      noValidate
    >
      {/* Hidden UTM attribution fields */}
      <input type="hidden" name="utm_source" value={utmParams.utm_source || ''} />
      <input type="hidden" name="utm_medium" value={utmParams.utm_medium || ''} />
      <input type="hidden" name="utm_campaign" value={utmParams.utm_campaign || ''} />

      {/* Honeypot spam protection */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('website')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="btr-name" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input
            id="btr-name"
            type="text"
            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Jane Murphy"
            {...register('name', { required: 'Full name is required' })}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="btr-email" className="block text-sm font-medium text-gray-700 mb-1">
            Business Email *
          </label>
          <input
            id="btr-email"
            type="email"
            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="jane@company.ie"
            {...register('email', {
              required: 'Business email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="btr-company" className="block text-sm font-medium text-gray-700 mb-1">
            Company Name *
          </label>
          <input
            id="btr-company"
            type="text"
            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm ${
              errors.companyName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Acme Solutions Ltd"
            {...register('companyName', { required: 'Company name is required' })}
          />
          {errors.companyName && (
            <p className="text-xs text-red-500 mt-1">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="btr-title" className="block text-sm font-medium text-gray-700 mb-1">
            Job Title
          </label>
          <input
            id="btr-title"
            type="text"
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm"
            placeholder="CEO / COO / Founder"
            {...register('jobTitle')}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="btr-country" className="block text-sm font-medium text-gray-700 mb-1">
            Country *
          </label>
          <select
            id="btr-country"
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm bg-white"
            {...register('country', { required: true })}
          >
            <option value="Ireland">Ireland</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="India">India</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="btr-size" className="block text-sm font-medium text-gray-700 mb-1">
            Company Size
          </label>
          <select
            id="btr-size"
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm bg-white"
            {...register('companySize')}
          >
            <option value="">Select size</option>
            {COMPANY_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="btr-contact-method" className="block text-sm font-medium text-gray-700 mb-1">
            Preferred Contact
          </label>
          <select
            id="btr-contact-method"
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm bg-white"
            {...register('preferredContact')}
          >
            <option value="Video Call (30 min)">Video Call (30 min)</option>
            <option value="Phone Call">Phone Call</option>
            <option value="Email">Email</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="btr-service" className="block text-sm font-medium text-gray-700 mb-1">
          Service of Interest *
        </label>
        <select
          id="btr-service"
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm bg-white"
          {...register('serviceInterest', { required: 'Please select a service' })}
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="btr-challenge" className="block text-sm font-medium text-gray-700 mb-1">
          Business Challenge *
        </label>
        <textarea
          id="btr-challenge"
          rows={4}
          className={`w-full px-3.5 py-2.5 border rounded-lg text-sm ${
            errors.message ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Briefly describe your goals, timeline, or current technology challenge..."
          {...register('message', { required: 'Please describe your challenge' })}
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            {...register('privacyConsent', {
              required: 'Please acknowledge the privacy notice to proceed',
            })}
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            I acknowledge that ITwala will process this enquiry in accordance with the{' '}
            <Link href="/privacy-policy" className="text-primary-600 underline hover:text-primary-700">
              Privacy Policy
            </Link>{' '}
            to respond to my request.
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="text-xs text-red-500 mt-1">{errors.privacyConsent.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          'Request Business Technology Review'
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-1">
        <ShieldCheck className="w-4 h-4 text-green-600" />
        <span>GDPR-aware handling · No obligation 30-minute discovery call</span>
      </div>
    </form>
  );
};

export default BusinessReviewForm;
