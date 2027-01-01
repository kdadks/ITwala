import { useEffect, useState } from 'react';
import Image from 'next/image';

interface ClientLogo {
  title: string;
  logo: string;
  href?: string;
}

const FALLBACK_CLIENT_LOGOS: ClientLogo[] = [
  { title: 'RaahiRides', logo: '/images/raahi_rides_logo.png', href: 'https://www.raahirides.com' },
  { title: 'Vishal Creations', logo: '/images/VC Logo.png', href: 'https://www.vishalcreations.com' },
  { title: 'How2doAI', logo: '/images/logo.png', href: 'https://www.how2doai.com' },
  { title: 'Ayuh Clinic', logo: '/images/AYUH_Logo_2.png', href: 'https://ayuhclinic.netlify.app/' },
  { title: 'KH Therapy', logo: '/images/KH.png', href: 'https://khtherapy.ie/' },
  { title: 'Nirchal', logo: '/images/Nirchal_Logo.png', href: 'https://nirchal.com/' },
  { title: 'eYogi Gurukul', logo: '/images/eyogiLogo.png', href: 'https://eyogigurukul.com/ssh-app' },
  { title: 'Pandit Rajesh Joshi', logo: '/images/Raj ji.svg', href: 'https://www.panditrajeshjoshi.com/' },
  { title: 'Adamstown.info', logo: '/images/adam.jpeg', href: 'https://www.adamstown.info' },
  { title: 'UK Knee & Sports Clinic', logo: '/images/UK.jpg', href: 'https://www.ukkneeandsportsinjuryclinic.co.uk/' },
];

const ClientLogosMarquee = () => {
  const [logos, setLogos] = useState<ClientLogo[]>(FALLBACK_CLIENT_LOGOS);

  useEffect(() => {
    let isMounted = true;
    const loadPortfolioLogos = async () => {
      try {
        const res = await fetch('/api/portfolio');
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) return;

        const validLogos: ClientLogo[] = data
          .filter(
            (item: any) =>
              item &&
              typeof item.logo === 'string' &&
              (item.logo.startsWith('/') || item.logo.startsWith('http'))
          )
          .map((item: any) => ({
            title: item.title || 'Client',
            logo: item.logo,
            href: item.href || undefined,
          }));

        if (isMounted && validLogos.length > 0) {
          setLogos(validLogos);
        }
      } catch {
        // Keep fallback logos on error
      }
    };

    loadPortfolioLogos();
    return () => {
      isMounted = false;
    };
  }, []);

  // Duplicate list to create a seamless infinite scroll loop
  const trackLogos = [...logos, ...logos];

  return (
    <section
      aria-label="Our Clients"
      className="relative bg-white border-y border-gray-200/60 py-6 md:py-7 overflow-hidden"
    >
      {/* Match hero section mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-8 bg-primary-500/40" />
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600/80 text-center">
            Selected client work and products we operate
          </p>
          <div className="h-px w-8 bg-primary-500/40" />
        </div>
      </div>

      <div
        className="relative z-10 w-full overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="animate-marquee items-center">
          {trackLogos.map((client, index) => {
            const logoContent = (
              <div className="flex items-center justify-center h-14 px-6 sm:px-10 shrink-0 group">
                <div className="relative flex items-center justify-center h-11 w-28 sm:w-32 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={client.logo}
                    alt={`${client.title} logo`}
                    width={128}
                    height={44}
                    className="object-contain max-h-11 w-auto"
                    unoptimized={client.logo.endsWith('.svg')}
                  />
                </div>
              </div>
            );

            return client.href ? (
              <a
                key={`${client.title}-${index}`}
                href={client.href}
                target="_blank"
                rel="noopener noreferrer"
                title={client.title}
                aria-label={client.title}
                className="focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg"
              >
                {logoContent}
              </a>
            ) : (
              <div key={`${client.title}-${index}`} title={client.title}>
                {logoContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ClientLogosMarquee;
