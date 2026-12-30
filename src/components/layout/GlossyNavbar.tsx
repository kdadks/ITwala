import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  User,
  LogOut,
  Settings,
  BookOpen,
  ChevronDown,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Code2,
  Building2,
  Calendar,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useCMSData } from '@/lib/cms';
import {
  CONSULTING_MENU_ITEMS,
  DEVELOPMENT_MENU_ITEMS,
  INDUSTRIES_DATA,
  ACADEMY_MENU_ITEMS,
} from '@/data/consultingData';

const DEFAULT_HEADER_CMS = {
  header: {
    showAnnouncement: false,
    announcementText: '⚡ New AI Crash Course Started! Enrol now for expert-led training',
    announcementLink: '/courses',
    announcementCta: 'Enroll Now →',
    brandName: 'ITwala',
    brandTagline: "IT - It's Simple",
    phoneHotline: '+91 98765 43210',
    primaryCtaText: 'Book a Consultation',
    primaryCtaLink: '/book-consultation',
  },
};

type DropdownKey = 'services' | 'industries' | 'academy' | null;

const GlossyNavbar = () => {
  const { cmsData } = useCMSData('global_header_footer', DEFAULT_HEADER_CMS);
  const headerCms = cmsData?.header || DEFAULT_HEADER_CMS.header;

  const router = useRouter();
  const { user, isAdmin, profile, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setIsUserMenuOpen(false);
      setActiveDropdown(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setActiveDropdown(null);
        setIsUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
    setMobileExpanded(null);
  }, [router.pathname]);

  const userMenuItems = user
    ? isAdmin
      ? [{ label: 'Admin Panel', href: '/admin', icon: Settings }]
      : [
          { label: 'Dashboard', href: '/dashboard', icon: User },
          { label: 'My Courses', href: '/dashboard/courses', icon: BookOpen },
          { label: 'Settings', href: '/dashboard/settings', icon: Settings },
        ]
    : [];

  const isServicesActive =
    router.pathname.startsWith('/services') ||
    router.pathname === '/consulting' ||
    router.pathname === '/fractional-cto-ireland' ||
    router.pathname === '/digital-transformation-consulting' ||
    router.pathname === '/technology-health-check' ||
    router.pathname === '/technology-strategy-programme-recovery';

  const isIndustriesActive = router.pathname.startsWith('/industries');
  const isAcademyActive =
    router.pathname === '/academy' ||
    router.pathname.startsWith('/courses') ||
    router.pathname === '/ai-education-guide';
  const isCaseStudiesActive =
    router.pathname === '/case-studies' || router.pathname === '/portfolio';
  const isInsightsActive =
    router.pathname === '/insights' || router.pathname.startsWith('/resources');

  const navLinkClass = (active: boolean) =>
    `relative px-2.5 xl:px-3 py-2 text-[13px] font-semibold rounded-full transition-all duration-200 whitespace-nowrap flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
      active
        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
        : 'text-gray-700 hover:text-primary-700 hover:bg-white/70'
    }`;

  const ctaText =
    headerCms?.primaryCtaText && headerCms.primaryCtaText !== 'Contact Us'
      ? headerCms.primaryCtaText
      : 'Book a Consultation';
  const ctaLink =
    headerCms?.primaryCtaLink && headerCms.primaryCtaLink !== '/contact'
      ? headerCms.primaryCtaLink
      : '/book-consultation';

  return (
    <>
      {headerCms?.showAnnouncement && headerCms?.announcementText && (
        <div className="bg-gradient-to-r from-accent-600 via-accent-500 to-amber-500 text-white text-xs font-semibold py-2 px-4 text-center z-50 relative flex items-center justify-center gap-2 shadow-sm">
          <span>{headerCms.announcementText}</span>
          {headerCms.announcementLink && (
            <Link
              href={headerCms.announcementLink}
              className="underline hover:text-white/90 font-bold ml-1"
            >
              {headerCms.announcementCta || 'Learn More →'}
            </Link>
          )}
        </div>
      )}

      <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-4 pt-3 pb-3 transition-all duration-300 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 shadow-md">
        <div className="container mx-auto max-w-7xl">
          <div
            className={`relative rounded-2xl lg:rounded-3xl transition-all duration-300 ${
              isScrolled ? 'shadow-2xl shadow-primary-900/20' : 'shadow-xl'
            }`}
            style={{
              background: isScrolled
                ? 'linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(249,250,251,0.94) 100%)'
                : 'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(249,250,251,0.88) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.65)',
            }}
          >
            <div className="flex justify-between items-center px-4 sm:px-6 h-16 md:h-20">
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center space-x-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
                aria-label="ITwala Home"
              >
                <div className="relative rounded-xl border border-white/60 shadow-md overflow-hidden bg-white">
                  <Image
                    src="/images/IT-WALA-logo-64x64.png"
                    alt="ITwala Logo"
                    width={48}
                    height={48}
                    className="h-10 w-10 md:h-11 md:w-11 object-contain"
                    priority
                  />
                </div>
                <div className="leading-tight">
                  <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent block">
                    {headerCms?.brandName || 'ITwala'}
                  </span>
                  <span className="text-[10px] md:text-[11px] font-semibold text-gray-600 tracking-wide block">
                    {headerCms?.brandTagline || "IT - It's Simple"}
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-gray-100/80 border border-gray-200/70 rounded-full px-2 py-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <Link href="/" className={navLinkClass(router.pathname === '/')}>
                  Home
                </Link>

                {/* Services Mega Menu */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('services')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={activeDropdown === 'services'}
                    aria-haspopup="true"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === 'services' ? null : 'services')
                    }
                    className={navLinkClass(isServicesActive)}
                  >
                    Services
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeDropdown === 'services' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'services' && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[680px] z-50"
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                          <div className="grid grid-cols-2 divide-x divide-gray-100 p-5 gap-4">
                            {/* Column 1: Technology Consulting */}
                            <div>
                              <div className="flex items-center gap-2 px-3 pb-3 mb-2 border-b border-gray-100">
                                <span className="w-7 h-7 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                                  <Briefcase className="w-4 h-4" />
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
                                  Technology Consulting
                                </span>
                              </div>
                              <ul className="space-y-1">
                                {CONSULTING_MENU_ITEMS.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      className="block rounded-xl px-3 py-2 hover:bg-primary-50 transition-colors group"
                                    >
                                      <div className="text-sm font-semibold text-gray-900 group-hover:text-primary-700 leading-snug">
                                        {item.label}
                                      </div>
                                      <div className="text-xs text-gray-500 mt-0.5 leading-snug">
                                        {item.description}
                                      </div>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Column 2: Project & Product Development */}
                            <div className="pl-4">
                              <div className="flex items-center gap-2 px-3 pb-3 mb-2 border-b border-gray-100">
                                <span className="w-7 h-7 rounded-lg bg-secondary-50 text-secondary-600 flex items-center justify-center">
                                  <Code2 className="w-4 h-4" />
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
                                  Project &amp; Product Development
                                </span>
                              </div>
                              <ul className="space-y-1">
                                {DEVELOPMENT_MENU_ITEMS.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      className="block rounded-xl px-3 py-2 hover:bg-secondary-50 transition-colors group"
                                    >
                                      <div className="text-sm font-semibold text-gray-900 group-hover:text-secondary-700 leading-snug">
                                        {item.label}
                                      </div>
                                      <div className="text-xs text-gray-500 mt-0.5 leading-snug">
                                        {item.description}
                                      </div>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-between text-xs">
                            <Link
                              href="/services"
                              className="font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
                            >
                              View All Services <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href="/book-consultation"
                              className="font-semibold text-gray-700 hover:text-primary-700 inline-flex items-center gap-1"
                            >
                              <Calendar className="w-3.5 h-3.5" />
                              Book a Business Technology Review
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Industries Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('industries')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={activeDropdown === 'industries'}
                    aria-haspopup="true"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === 'industries' ? null : 'industries')
                    }
                    className={navLinkClass(isIndustriesActive)}
                  >
                    Industries
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeDropdown === 'industries' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'industries' && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full pt-3 w-80 z-50"
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden p-3">
                          <div className="flex items-center gap-2 px-3 pb-2 mb-1 border-b border-gray-100">
                            <Building2 className="w-4 h-4 text-primary-600" />
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
                              Industries We Serve
                            </span>
                          </div>
                          <ul className="space-y-0.5">
                            {INDUSTRIES_DATA.map((industry) => (
                              <li key={industry.slug}>
                                <Link
                                  href={`/industries/${industry.slug}`}
                                  className="block rounded-xl px-3 py-2 hover:bg-primary-50 transition-colors group"
                                >
                                  <div className="text-sm font-semibold text-gray-900 group-hover:text-primary-700">
                                    {industry.name}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                                    {industry.tagline}
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-2 pt-2 border-t border-gray-100 px-3">
                            <Link
                              href="/industries"
                              className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
                            >
                              Explore All Industries <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/case-studies" className={navLinkClass(isCaseStudiesActive)}>
                  Case Studies
                </Link>

                {/* Academy — prominent top-level pillar */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('academy')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={activeDropdown === 'academy'}
                    aria-haspopup="true"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === 'academy' ? null : 'academy')
                    }
                    className={navLinkClass(isAcademyActive)}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Academy
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeDropdown === 'academy' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'academy' && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-full pt-3 w-72 z-50"
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden p-3">
                          <div className="flex items-center gap-2 px-3 pb-2 mb-1 border-b border-gray-100">
                            <GraduationCap className="w-4 h-4 text-accent-600" />
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
                              ITWala Academy
                            </span>
                          </div>
                          <ul className="space-y-0.5">
                            {ACADEMY_MENU_ITEMS.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  className="block rounded-xl px-3 py-2 hover:bg-accent-50 transition-colors group"
                                >
                                  <div className="text-sm font-semibold text-gray-900 group-hover:text-accent-700">
                                    {item.label}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5">
                                    {item.description}
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/about" className={navLinkClass(router.pathname === '/about')}>
                  About
                </Link>

                <Link href="/insights" className={navLinkClass(isInsightsActive)}>
                  Insights
                </Link>

                <Link href="/contact" className={navLinkClass(router.pathname === '/contact')}>
                  Contact
                </Link>
              </nav>

              {/* Right Side: CTA / User Menu + Mobile Toggle */}
              <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                {user ? (
                  <div className="relative hidden lg:flex items-center gap-2">
                    <Link
                      href={ctaLink}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 rounded-full shadow-sm transition-all whitespace-nowrap"
                    >
                      Book Call
                    </Link>
                    <button
                      type="button"
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-primary-600 p-1.5 rounded-full bg-white border border-gray-200 shadow-sm transition-colors"
                      aria-label="Open account menu"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white font-semibold text-xs">
                        {profile?.full_name?.[0] || user.email?.[0]?.toUpperCase()}
                      </div>
                    </button>

                    <AnimatePresence>
                      {isUserMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-200 py-2 z-50"
                        >
                          {userMenuItems.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-primary-50 mx-1 rounded-xl transition-colors"
                              >
                                <IconComponent className="w-4 h-4 text-gray-500" />
                                <span>{item.label}</span>
                              </Link>
                            );
                          })}
                          <div className="border-t border-gray-100 mt-1 pt-1 mx-1">
                            <button
                              type="button"
                              onClick={signOut}
                              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                            >
                              <LogOut className="w-4 h-4" />
                              <span>Sign out</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="hidden lg:flex items-center gap-2">
                    <Link
                      href="/auth"
                      className="px-3 py-2 text-xs font-semibold text-gray-700 hover:text-primary-700 transition-colors whitespace-nowrap"
                    >
                      Sign In
                    </Link>
                    <Link
                      href={ctaLink}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 shadow-md shadow-primary-500/25 transition-all whitespace-nowrap"
                    >
                      <span>{ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={isMenuOpen}
                  className="lg:hidden p-2.5 text-primary-700 hover:text-primary-800 bg-white rounded-full border border-gray-200 shadow-sm transition-colors"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden mt-2 mx-auto max-w-7xl rounded-2xl bg-white shadow-2xl border border-gray-200"
            >
              <nav
                aria-label="Mobile navigation"
                className="max-h-[calc(100vh-110px)] overflow-y-auto px-4 py-5 space-y-2"
              >
                <Link
                  href="/"
                  className={`block px-4 py-2.5 text-sm font-semibold rounded-xl ${
                    router.pathname === '/'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-800 hover:bg-primary-50'
                  }`}
                >
                  Home
                </Link>

                {/* Mobile Services Accordion */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileExpanded === 'services'}
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === 'services' ? null : 'services')
                    }
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-xl ${
                      isServicesActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === 'services' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileExpanded === 'services' && (
                    <div className="mt-1 ml-3 pl-3 border-l-2 border-primary-100 space-y-3 py-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-primary-600 px-2 mb-1">
                          Technology Consulting
                        </div>
                        {CONSULTING_MENU_ITEMS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-2 py-1.5 text-sm text-gray-700 hover:text-primary-600 rounded-lg"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-secondary-600 px-2 mb-1">
                          Project &amp; Product Development
                        </div>
                        {DEVELOPMENT_MENU_ITEMS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-2 py-1.5 text-sm text-gray-700 hover:text-secondary-600 rounded-lg"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Industries Accordion */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileExpanded === 'industries'}
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === 'industries' ? null : 'industries')
                    }
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-xl ${
                      isIndustriesActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <span>Industries</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === 'industries' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileExpanded === 'industries' && (
                    <div className="mt-1 ml-3 pl-3 border-l-2 border-primary-100 space-y-1 py-1.5">
                      {INDUSTRIES_DATA.map((industry) => (
                        <Link
                          key={industry.slug}
                          href={`/industries/${industry.slug}`}
                          className="block px-2 py-1.5 text-sm text-gray-700 hover:text-primary-600 rounded-lg"
                        >
                          {industry.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/case-studies"
                  className={`block px-4 py-2.5 text-sm font-semibold rounded-xl ${
                    isCaseStudiesActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-800 hover:bg-primary-50'
                  }`}
                >
                  Case Studies
                </Link>

                {/* Mobile Academy Accordion — clearly highlighted */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileExpanded === 'academy'}
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === 'academy' ? null : 'academy')
                    }
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-xl ${
                      isAcademyActive
                        ? 'bg-accent-50 text-accent-700'
                        : 'text-gray-800 hover:bg-accent-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-accent-600" />
                      Academy
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === 'academy' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileExpanded === 'academy' && (
                    <div className="mt-1 ml-3 pl-3 border-l-2 border-accent-200 space-y-1 py-1.5">
                      {ACADEMY_MENU_ITEMS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-2 py-1.5 text-sm text-gray-700 hover:text-accent-700 rounded-lg"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/about"
                  className={`block px-4 py-2.5 text-sm font-semibold rounded-xl ${
                    router.pathname === '/about'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-800 hover:bg-primary-50'
                  }`}
                >
                  About
                </Link>

                <Link
                  href="/insights"
                  className={`block px-4 py-2.5 text-sm font-semibold rounded-xl ${
                    isInsightsActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-800 hover:bg-primary-50'
                  }`}
                >
                  Insights
                </Link>

                <Link
                  href="/contact"
                  className={`block px-4 py-2.5 text-sm font-semibold rounded-xl ${
                    router.pathname === '/contact'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-800 hover:bg-primary-50'
                  }`}
                >
                  Contact
                </Link>

                {/* Mobile Actions */}
                <div className="pt-3 border-t border-gray-200 space-y-2">
                  <Link
                    href={ctaLink}
                    className="block w-full px-4 py-3 text-center text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 shadow-sm"
                  >
                    {ctaText}
                  </Link>

                  {user ? (
                    <div className="space-y-1 pt-2">
                      {userMenuItems.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-800 hover:bg-primary-50 rounded-xl"
                          >
                            <IconComponent className="w-4 h-4" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => {
                          signOut();
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/auth"
                      className="block w-full px-4 py-2.5 text-center text-sm font-semibold text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50"
                    >
                      Sign In / Register
                    </Link>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default GlossyNavbar;
