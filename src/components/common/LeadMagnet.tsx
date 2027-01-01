import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import toast from 'react-hot-toast';
import { CheckCircle2, FileText, Loader2, ShieldCheck } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';
import { captureUtmParams, getStoredUtmParams, UtmParams } from '@/utils/utm';

interface LeadMagnetFormData {
  firstName: string;
  email: string;
  company: string;
  consent: boolean;
  website?: string; // honeypot
}

interface LeadMagnetProps {
  title?: string;
  description?: string;
  sourcePage?: string;
  resourceTitle?: string;
  ctaLabel?: string;
}

const LeadMagnet: React.FC<LeadMagnetProps> = ({
  title = 'Get Practical AI & Tech Briefings',
  description = 'Receive our executive checklists, architecture templates, and cost benchmarks. No fluff, no spam — unsubscribe any time.',
  sourcePage,
  resourceTitle,
  ctaLabel = 'Send Me the Briefing',
}) => {
  const router = useRouter();
  const supabase = useSupabaseClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [utmParams, setUtmParams] = useState<UtmParams>({});

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadMagnetFormData>({
    defaultValues: {
      firstName: '',
      email: '',
      company: '',
      consent: false,
    },
  });

  useEffect(() => {
    setUtmParams(captureUtmParams());
  }, [router.asPath]);

  const onSubmit = async (data: LeadMagnetFormData) => {
    // Honeypot check
    if (data.website) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const originPage = sourcePage || router.asPath || '/resources';
      const storedUtm = getStoredUtmParams();
      const utmSource = storedUtm.utm_source || utmParams.utm_source;
      const utmMedium = storedUtm.utm_medium || utmParams.utm_medium;
      const utmCampaign = storedUtm.utm_campaign || utmParams.utm_campaign;

      const subject = resourceTitle
        ? `Lead Magnet Request: ${resourceTitle}`
        : `Lead Magnet Signup: ${originPage}`;

      const message = [
        `Lead magnet request submitted from ${originPage}.`,
        resourceTitle ? `Article / Resource: ${resourceTitle}` : '',
        `Company: ${data.company}`,
        'Marketing opt-in consent: Checked (requires double opt-in confirmation email before adding to marketing campaigns).',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.firstName,
          email: data.email,
          companyName: data.company,
          subject,
          message,
          sourcePage: originPage,
          formType: 'lead-magnet',
          marketingConsent: data.consent,
          utmSource,
          utmMedium,
          utmCampaign,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || 'Could not submit your request.');
      }

      setSubmitted(true);
      toast.success('Request received! Please check your inbox to confirm.');

      // Consent-gated, PII-free analytics event
      trackEvent(supabase, 'lead_magnet_submit', {
        source_page: originPage,
        has_resource_context: Boolean(resourceTitle),
      });

      reset();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section
        aria-label="Lead magnet confirmation"
        className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 text-center"
      >
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Thanks — Your Request Is In
        </h3>
        <p className="text-sm text-gray-700 max-w-xl mx-auto leading-relaxed">
          We have logged your request and will send the requested material shortly. Because we use{' '}
          <strong>double opt-in</strong> for marketing updates, you will only be added to ongoing
          briefings after you confirm your email address via our confirmation link.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Download executive briefing"
      className="rounded-2xl bg-white border border-gray-200 shadow-sm p-6 sm:p-8"
    >
      <div className="flex items-start gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
            {title}
          </h3>
          <p className="text-sm text-gray-600 mt-1 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <form
        name="lead-magnet"
        method="POST"
        data-netlify="true"
        netlify-honeypot="website"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
      >
        {/* Netlify Forms & UTM attribution hidden fields */}
        <input type="hidden" name="form-name" value="lead-magnet" />
        <input type="hidden" name="source_page" value={sourcePage || router.asPath || '/resources'} />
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="lm-first-name" className="block text-xs font-semibold text-gray-700 mb-1">
              First Name *
            </label>
            <input
              id="lm-first-name"
              type="text"
              placeholder="Jane"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.firstName ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('firstName', { required: 'First name is required' })}
            />
            {errors.firstName && (
              <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="lm-email" className="block text-xs font-semibold text-gray-700 mb-1">
              Work Email *
            </label>
            <input
              id="lm-email"
              type="email"
              placeholder="jane@company.com"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('email', {
                required: 'Work email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Enter a valid email address',
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="lm-company" className="block text-xs font-semibold text-gray-700 mb-1">
              Company *
            </label>
            <input
              id="lm-company"
              type="text"
              placeholder="Acme Ltd"
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.company ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('company', { required: 'Company name is required' })}
            />
            {errors.company && (
              <p className="text-xs text-red-500 mt-1">{errors.company.message}</p>
            )}
          </div>
        </div>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            {...register('consent', {
              required: 'Please confirm your consent so we can email you',
            })}
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            Yes, send me this resource and occasional practical technology briefings. I understand
            ITWala uses double opt-in for marketing emails and processes my data under the{' '}
            <Link href="/privacy-policy" className="text-primary-600 underline hover:text-primary-700">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="text-xs text-red-500">{errors.consent.message}</p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm shadow-sm transition-colors disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              ctaLabel
            )}
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            Double opt-in · Unsubscribe anytime
          </span>
        </div>
      </form>
    </section>
  );
};

export default LeadMagnet;
