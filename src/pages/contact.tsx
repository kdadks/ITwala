import { NextPage } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import ContactInfo from '@/components/contact/ContactInfo';
import Faqs from '@/components/contact/Faqs';
import SEOHead from '@/components/seo/SEOHead';
import { useCMSData } from '@/lib/cms';
import { captureUtmParams, getStoredUtmParams, UtmParams } from '@/utils/utm';

const consultingServices = [
  "AI Powered Solutions",
  "Digital Transformation",
  "IT Staffing Partner",
  "Product Strategy & Development",
  "Technical Consulting",
  "Training & Development"
];

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  service: string;
  courseName?: string;
  consultingType?: string;
}

const DEFAULT_CONTACT_CMS = {
  hero: {
    badge: 'Get In Touch · Support & Enquiries',
    title: 'Contact Our Team',
    subtitle: 'Have questions about our courses or software consulting? Our experts are ready to help.',
  },
  seo: {
    metaTitle: 'Contact ITWala | Dublin, London, Bengaluru & Lucknow',
    metaDescription: 'Talk to ITWala about fractional CTO advisory, a technology health check or a software project. Email or book a 30-minute call.',
    keywords: 'contact ITwala, AI academy support, AI course guidance, web development consulting, IT consulting contact',
    ogImage: '',
  },
};

const Contact: NextPage = () => {
  const router = useRouter();
  const { cmsData } = useCMSData('contact', DEFAULT_CONTACT_CMS);
  const hero = cmsData.hero || DEFAULT_CONTACT_CMS.hero;
  const seo = cmsData.seo || DEFAULT_CONTACT_CMS.seo;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [courseOptions, setCourseOptions] = useState<string[]>([]);
  const [utmParams, setUtmParams] = useState<UtmParams>({});
  const { register, handleSubmit, reset, setValue, formState: { errors }, watch } = useForm<ContactFormData>();
  const watchService = watch('service', selectedService);

  useEffect(() => {
    setUtmParams(captureUtmParams());
  }, [router.asPath]);

  useEffect(() => {
    if (!router.isReady) return;
    const { service, subject, message } = router.query;
    if (typeof service === 'string' && service) {
      setSelectedService(service);
      setValue('service', service, { shouldValidate: false, shouldDirty: true });
    }
    if (typeof subject === 'string' && subject) {
      setValue('subject', subject, { shouldValidate: false, shouldDirty: true });
    }
    if (typeof message === 'string' && message) {
      setValue('message', message, { shouldValidate: false, shouldDirty: true });
    }
  }, [router.isReady, router.query, setValue]);

  useEffect(() => {
    if (!router.isReady) return;
    const { consultingType, courseName } = router.query;
    if (watchService === 'Consulting' && typeof consultingType === 'string' && consultingType) {
      setValue('consultingType', consultingType, { shouldValidate: false, shouldDirty: true });
    }
    if (watchService === 'Academy' && typeof courseName === 'string' && courseName) {
      setValue('courseName', courseName, { shouldValidate: false, shouldDirty: true });
    }
  }, [router.isReady, router.query, watchService, courseOptions, setValue]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('/api/courses');
        if (response.ok) {
          const { courses } = await response.json();
          const titles = courses.map((course: any) => course.title).sort();
          setCourseOptions(titles);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    };

    fetchCourses();
  }, []);
  
  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const storedUtm = getStoredUtmParams();
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          sourcePage: '/contact',
          formType: 'contact',
          utmSource: storedUtm.utm_source || utmParams.utm_source,
          utmMedium: storedUtm.utm_medium || utmParams.utm_medium,
          utmCampaign: storedUtm.utm_campaign || utmParams.utm_campaign,
        }),
      });

      if (response.ok) {
        toast.success('Thank you for contacting us! We will get back to you shortly.');
        reset();
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title={seo.metaTitle}
        description={seo.metaDescription}
        keywords={seo.keywords}
        canonicalUrl="https://it-wala.com/contact"
        ogImage={seo.ogImage}
      />

      <main>
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-primary-500/40 to-transparent hidden lg:block" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-11 pb-12 lg:pt-12 lg:pb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-7">
                <div className="h-px w-10 bg-primary-500 shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-500">{hero.badge || 'Get In Touch · Support & Enquiries'}</span>
              </div>
              <h1 className="font-serif text-[2.4rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.06] text-gray-900 mb-5">
                {hero.title}
              </h1>
              <div className="flex items-center gap-3">
                <div className="w-[3px] h-9 bg-accent-500 rounded-full shrink-0" />
                <p className="text-[1.05rem] text-gray-600 font-medium leading-snug">
                  {hero.subtitle}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-6 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-lg shadow-lg p-6 md:p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                  
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Hidden UTM attribution fields */}
                    <input type="hidden" name="utm_source" value={utmParams.utm_source || ''} />
                    <input type="hidden" name="utm_medium" value={utmParams.utm_medium || ''} />
                    <input type="hidden" name="utm_campaign" value={utmParams.utm_campaign || ''} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="John Doe"
                          {...register('name', { required: 'Name is required' })}
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="you@example.com"
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                              message: 'Invalid email address',
                            },
                          })}
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="+91 9999999999"
                          {...register('phone')}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                        <input
                          type="text"
                          id="subject"
                          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="Course Inquiry"
                          {...register('subject', { required: 'Subject is required' })}
                        />
                        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                      <textarea
                        id="message"
                        rows={5}
                        className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="How can we help you?"
                        {...register('message', { required: 'Message is required' })}
                      ></textarea>
                      {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
                    </div>

                    {/* New Services Dropdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Services *</label>
                        <select
                          id="service"
                          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.service ? 'border-red-500' : 'border-gray-300'}`}
                          {...register('service', { required: 'Service is required' })}
                        >
                          <option value="">Select Service</option>
                          <option value="Academy">Academy</option>
                          <option value="Consulting">Consulting</option>
                        </select>
                        {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service.message}</p>}
                      </div>
                      {/* Conditional Field */}
                      {watchService === 'Academy' && (
                        <div>
                          <label htmlFor="courseName" className="block text-sm font-medium text-gray-700 mb-1">Course Name *</label>
                          <select
                            id="courseName"
                            className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.courseName ? 'border-red-500' : 'border-gray-300'}`}
                            {...register('courseName', { required: 'Course name is required' })}
                          >
                            <option value="">Select Course</option>
                            {courseOptions.map(course => (
                              <option key={course} value={course}>{course}</option>
                            ))}
                          </select>
                          {errors.courseName && <p className="mt-1 text-sm text-red-500">{errors.courseName.message}</p>}
                        </div>
                      )}
                      {watchService === 'Consulting' && (
                        <div>
                          <label htmlFor="consultingType" className="block text-sm font-medium text-gray-700 mb-1">Consulting Type *</label>
                          <select
                            id="consultingType"
                            className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.consultingType ? 'border-red-500' : 'border-gray-300'}`}
                            {...register('consultingType', { required: 'Consulting type is required' })}
                          >
                            <option value="">Select Consulting Service</option>
                            {consultingServices.sort().map(service => (
                              <option key={service} value={service}>{service}</option>
                            ))}
                          </select>
                          {errors.consultingType && <p className="mt-1 text-sm text-red-500">{errors.consultingType.message}</p>}
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="py-3 px-6 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-md transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>

              <ContactInfo infoData={cmsData.contact_info} />
            </div>
          </div>
        </section>

        <section className="mb-16 mt-8">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Locations</h2>
              <div className="relative w-full h-[400px] rounded-lg overflow-hidden">
                <iframe
                  src={cmsData.contact_info?.mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.817036747081!2d80.9461593150447!3d26.8466939831587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2b0b0b0b0b0%3A0x0!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1684637298945!5m2!1sen!2sin"}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        <Faqs faqsData={cmsData.faqs as any} />
      </main>
    </>
  );
};

export default Contact;