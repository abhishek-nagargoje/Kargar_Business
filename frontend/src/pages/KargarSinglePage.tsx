import { type ReactNode, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useInView } from 'react-intersection-observer';
import { staticSrcSet } from '@/config/responsiveImages';
import CountUpModule from 'react-countup';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  Cpu,
  Globe,
  Scale,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smile,
  Users,
  X,
  Menu,
  type LucideIcon,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { EnquiryForm } from '@/features/enquiry/components/EnquiryForm';
import { useBusinessPhone } from '@/hooks/useBusinessPhone';
import { contactDetails, telHref } from '@/config/contact';
import { ReviewsSection } from '@/features/reviews/components/ReviewsSection';
import { TrustedClientsSection } from '@/features/reviews/components/TrustedClientsSection';
import { ServicesSection } from '@/features/home/components/ServicesSection';
import { ServiceCatalogSection } from '@/features/services/components/ServiceCatalogSection';
import { CompanyProfileSection } from '@/features/home/components/CompanyProfile';
import { HeroRecognitionNote, RecognitionSection } from '@/features/home/components/Recognition';
import { IndustriesSection } from '@/features/home/components/IndustriesSection';
import { useContactNavigation } from '@/features/services/hooks/useContactNavigation';
import { Link } from 'react-router';
import { SEO } from '@/components/seo/SEO';
import { buildCanonicalUrl } from '@/lib/seo/canonical';
import { getSeoEntry } from '@/features/seo/registry';
import { PuneServicesLinksSection } from '@/features/pune-landing/components/PuneServicesLinksSection';
import { clusters, footerClusterPages, punePagesByPath } from '@/features/pune-landing/config/punePages';
import { serviceCategories } from '@/features/services/config';
import { buildFAQSchema } from '@/lib/seo/schema';
import { stripInline } from '@/features/pune-landing/utils/inlineText';
import { SectorsContent } from '@/features/sectors/components/SectorsContent';
import { sectorFaqs } from '@/features/sectors/config/sectors';
import { SupportContent } from '@/features/support/components/SupportContent';
import { supportFaqs } from '@/features/support/config/supportFaqs';

const CountUp =
  typeof CountUpModule === 'function'
    ? CountUpModule
    : (CountUpModule as unknown as { default: typeof CountUpModule }).default;

interface NavItem {
  label: string;
  href: string;
  children?: string[];
}



interface StatItem {
  value: string;
  label: string;
  note?: string;
  icon: LucideIcon;
  accent?: boolean;
  countTo?: number;
  suffix?: string;
}

interface FeatureItem {
  title: string;
  text: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Company Profile', href: '/company-profile' },
  { label: 'Support', href: '/support' },
  { label: 'Contact Us', href: '/contact-us' },
];

// Only figures stated in the approved Company Profile / Brochure (Profile p.11-12, Brochure p.2-3).
// Do not add headcount, client, site, city or years figures without a documented source.
const heroStats: StatItem[] = [
  { value: '98%', countTo: 98, suffix: '%', label: 'Client Retention', icon: Smile },
  { value: '95%', countTo: 95, suffix: '%', label: 'Employee Retention', icon: Users },
  { value: '100%', countTo: 100, suffix: '%', label: 'Financial Transparency', icon: ShieldCheck },
  { value: '6', countTo: 6, label: 'Sectors Served', icon: Building2 },
];

const serviceStats: StatItem[] = [
  { value: '98%', label: 'Client Retention', note: 'Long-term relationships with the properties we serve.', icon: Smile },
  { value: '95%', label: 'Employee Retention', note: 'Stable site teams, trained round the year.', icon: Users },
  { value: '100%', label: 'Financial Transparency', note: 'Ask what the staff at your site are paid.', icon: ShieldCheck },
  { value: '6', label: 'Sectors Served', note: 'Residential, corporate, commercial, education, healthcare, manufacturing.', icon: Building2 },
  { value: 'Pune', label: 'Head Office in Baner', note: 'Serving societies and businesses across Pune.', icon: MapPin, accent: true },
];

const serviceHeroFeatures: FeatureItem[] = [
  { title: 'People First', text: 'Trained & Verified Staff', icon: Users },
  { title: 'Technology Driven', text: 'Smart & Efficient Operations', icon: Cpu },
  { title: 'Quality Assured', text: 'Strict Quality Standards', icon: BadgeCheck },
  // "Eco-friendly" removed: not supported by the Company Profile or Brochure (SEO_CONTENT_PLAN §0).
  { title: 'Payroll Transparency', text: 'Staff Pay You Can Verify', icon: Scale },
];

// No response-time commitment: none is stated in KARGAR's Company Profile or Brochure.
const contactHighlights: FeatureItem[] = [
  { title: 'Office Hours', text: 'Mon - Sat: 09:00 AM - 06:00 PM', icon: Clock },
  { title: 'Expert Support', text: 'Talk to our facility management experts', icon: Users },
  { title: 'Trusted Partner', text: 'Reliable solutions for your business', icon: BadgeCheck },
];

// Property types from the Company Profile (p.3-4). KARGAR's documented footprint is Pune only.
const servedPropertyTypes = ['Residential Societies', 'Corporate Offices', 'Commercial Complexes', 'Educational Institutes', 'Manufacturing Plants'];

function isActiveRoute(currentPath: string, href: string) {
  if (href === '/') return currentPath === '/';
  if (href === '/contact-us') return currentPath === '/contact-us' || currentPath === '/contact';
  // Category/service detail pages and the Pune service pages all sit under "Services" in the IA.
  if (href === '/services') return currentPath === '/services' || currentPath.startsWith('/services/') || currentPath in punePagesByPath;
  return currentPath === href;
}

function KargarButton({
  children,
  href,
  variant = 'primary',
  type = 'button',
}: {
  children: string;
  href?: string;
  variant?: 'primary' | 'dark' | 'outline';
  type?: 'button' | 'submit';
}) {
  const className = `kb-btn kb-btn--${variant}`;
  if (href) {
    // Check if it's an external link or anchor (e.g., tel: or mailto: or #)
    if (href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a className={className} href={href}>
          {children}
          <ArrowRight size={18} />
        </a>
      );
    }
    return (
      <Link className={className} to={href}>
        {children}
        <ArrowRight size={18} />
      </Link>
    );
  }

  return (
    <button className={className} type={type}>
      {children}
      <ArrowRight size={18} />
    </button>
  );
}

export function Header({ activePath }: { activePath: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const contactPage = activePath === '/contact' || activePath === '/contact-us';
  const { navigateToContact, contactHref } = useContactNavigation();
  const topbarPhone = useBusinessPhone(contactPage ? '+91 78218 44591' : '+91-7821844591');
  const navPhone = useBusinessPhone('+91-7821844591');

  return (
    <header className="kb-header">
      <a href="#main-content" className="kb-skip-link">Skip to main content</a>
      <div className="kb-topbar">
        <div className="kb-container kb-topbar__inner">
          <div className="kb-topbar__left">
            <a href={`mailto:${contactDetails.email}`}><Mail size={15} /> {contactDetails.email}</a>
            <span aria-hidden="true" />
            <a href={topbarPhone.href}><Phone size={15} /> {topbarPhone.display}</a>
            <span aria-hidden="true" />
            {contactPage ? (
              <a href="#contact-form"><Clock size={15} /> Mon - Sat: 09:00 AM - 06:00 PM</a>
            ) : (
              <a href={telHref(contactDetails.alternatePhone)}><Phone size={15} /> {contactDetails.alternatePhone.display}</a>
            )}
          </div>
        </div>
      </div>

      <div className="kb-nav">
        <div className="kb-container kb-nav__inner">
          <a className="kb-logo" href="/" aria-label="KARGAR Facility Management home">
            <BrandLogo />
          </a>

          <nav className={`kb-menu ${isOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <div className="kb-menu__item" key={item.label}>
                <Link
                  className={isActiveRoute(activePath, item.href) ? 'is-active' : undefined}
                  to={item.href}
                  onClick={() => { setIsOpen(false); }}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>

          <div className="kb-nav__actions">
            <a className="kb-call" href={navPhone.href}>
              <span><Phone size={24} /></span>
              <small>Call for More Information</small>
              <strong>{navPhone.display}</strong>
            </a>
            <Link 
              className="kb-btn kb-btn--primary"
              to={contactHref}
              onClick={(e) => { setIsOpen(false); navigateToContact({ source: 'header', ctaPosition: 'navbar' }, e); }}
            >
              Request Proposal
              <ArrowRight size={18} />
            </Link>
            <button
              className="kb-mobile"
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              onClick={() => { setIsOpen((value) => !value); }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function HomeHero() {
  const { navigateToContact, contactHref } = useContactNavigation();
  return (
    <section className="kb-home-hero" id="home">
      <img className="kb-home-hero__image" src="/images/page/hero-building.webp" srcSet={staticSrcSet('/images/page/hero-building.webp')} sizes="100vw" width={1672} height={941} fetchPriority="high" alt="" aria-hidden="true" />
      <div className="kb-home-hero__wash" />
      <div className="kb-container kb-home-hero__inner">
        <div className="kb-home-hero__copy">
          <p className="kb-eyebrow kb-eyebrow--line">Integrated Facility Management Solutions</p>
          <h1>
            Reliable Facility <br className="kb-mobile-line" />
            Management <br className="kb-mobile-line" />
            Solutions that keep <br className="kb-mobile-line" />
            your Business{' '}
            <span>Running Seamlessly</span>
          </h1>
          <p>We deliver integrated facility management services that ensure clean, safe, efficient, and productive environments.</p>
          <div className="kb-actions">
            <KargarButton href="/services" variant="dark">Explore Services</KargarButton>
            <Link 
              className="kb-btn kb-btn--primary"
              to={contactHref}
              onClick={(e) => { navigateToContact({ source: 'homepage', ctaPosition: 'hero' }, e); }}
            >
              Request Proposal
              <ArrowRight size={18} />
            </Link>
          </div>
          <HeroRecognitionNote />
        </div>
      </div>
      <div className="kb-container">
        <StatsOverlay stats={heroStats} />
      </div>
    </section>
  );
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

function AnimatedStatValue({
  value,
  countTo,
  suffix = '',
  active,
  reducedMotion,
  delay,
}: {
  value: string;
  countTo?: number;
  suffix?: string;
  active: boolean;
  reducedMotion: boolean;
  delay: number;
}) {
  if (reducedMotion) {
    return <>{value}</>;
  }

  if (!active || countTo === undefined) {
    return <>0{suffix}</>;
  }

  return (
    <CountUp
      start={0}
      end={countTo}
      duration={2.15}
      delay={delay}
      suffix={suffix}
      separator=","
      useEasing
    />
  );
}

function StatsOverlay({ stats }: { stats: StatItem[] }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="kb-hero-stats" ref={ref} role="list" aria-label="KARGAR operational performance statistics">
      {stats.map(({ value, countTo, suffix, label, icon: Icon }, index) => (
        <article key={label} role="listitem" aria-label={`${value} ${label}`}>
          <span className="kb-hero-stat-card__icon" aria-hidden="true">
            <Icon size={34} strokeWidth={2.35} />
          </span>
          <div>
            <strong className="kb-hero-stat-card__value" aria-hidden="true">
              <AnimatedStatValue
                value={value}
                countTo={countTo}
                suffix={suffix}
                active={inView}
                reducedMotion={prefersReducedMotion}
                delay={index * 0.12}
              />
            </strong>
            <span className="kb-hero-stat-card__label">{label}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function ClientStrip() {
  return <TrustedClientsSection />;
}



function ServicesHero() {
  return (
    <section className="kb-services-hero">
      <img src="/images/page/services-hero.webp" srcSet={staticSrcSet('/images/page/services-hero.webp')} sizes="100vw" width={1672} height={941} alt="" aria-hidden="true" />
      <div className="kb-services-hero__shade" />
      <div className="kb-container kb-services-hero__inner">
        <div className="kb-services-hero__copy">
          <p className="kb-eyebrow">Our Services</p>
          <h1>Integrated Facility Management <span>Solutions for Every Need</span></h1>
          <p>
            We offer comprehensive facility management services tailored to meet the unique requirements of your business.
            Our solutions ensure efficiency, safety, and sustainability across all your operations.
          </p>
        </div>
      </div>
      <FeaturePill />
    </section>
  );
}

function FeaturePill() {
  return (
    <div className="kb-feature-pill">
      {serviceHeroFeatures.map(({ title, text, icon: Icon }) => (
        <article key={title}>
          <span><Icon size={24} /></span>
          <div>
            <strong>{title}</strong>
            <small>{text}</small>
          </div>
        </article>
      ))}
    </div>
  );
}

function StatsBand() {
  return (
    <section className="kb-container">
      <div className="kb-stats-band">
        {serviceStats.map(({ value, label, note, icon: Icon, accent }) => (
          <article className={accent ? 'is-accent' : undefined} key={label}>
            <span><Icon size={35} /></span>
            <div>
              <strong>{value}</strong>
              <h3>{label}</h3>
              <p>{note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}





function SupportBand() {
  const { navigateToContact, contactHref } = useContactNavigation();
  return (
    <section className="kb-support" id="support">
      <div className="kb-container kb-support__inner">
        <div>
          <p className="kb-eyebrow">Support</p>
          <h2>Fast response. Expert coordination. Reliable follow-through.</h2>
        </div>
        <Link 
          className="kb-btn kb-btn--primary"
          to={contactHref}
          onClick={(e) => { navigateToContact({ source: 'support_band', ctaPosition: 'footer-cta' }, e); }}
        >
          Talk to Our Team
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

function ContactPage() {
  const phone = useBusinessPhone();
  return (
    <section className="kb-contact-page" id="contact">
      <div className="kb-container kb-contact-grid">
        <div className="kb-contact-left">
          <div className="kb-breadcrumb"><a href="/">Home</a><span>›</span><strong>Contact Us</strong></div>
          <h1>Contact KARGAR <span>Facility Management in Pune</span></h1>
          <p>Have a question, need a proposal, or want to learn more about our facility management services in Pune and PCMC? Call, email or visit our Baner office, or send us a message using the form.</p>
          <div className="kb-contact-highlights">
            {contactHighlights.map(({ title, text, icon: Icon }) => (
              <article key={title}>
                <span><Icon size={24} /></span>
                <div><strong>{title}</strong><small>{text}</small></div>
              </article>
            ))}
          </div>

          <div className="kb-info-card">
            <div className="kb-info-card__copy">
              <h2>Get in Touch</h2>
              <p>Reach out to us using any of the following channels.</p>
              <OptimizedImage
                src="/images/page/contact-building.webp"
                alt="Modern commercial office building"
                showBlur={false}
              />
            </div>
            <div className="kb-info-list">
              <ContactInfo icon={MapPin} title="Our Office" text={`${contactDetails.address.display}, India`} />
              <ContactInfo icon={Phone} title="Call Us" text={`${phone.display}|Alternate: ${contactDetails.alternatePhone.display}|${contactDetails.hours}`} />
              <ContactInfo icon={Mail} title="Email Us" text={`${contactDetails.email}|We'll reply as soon as possible`} />
              <ContactInfo icon={Globe} title="Website" text="www.kargarbusinessservices.com|Visit our website for more information" />
            </div>
          </div>
          <MapPreview />
        </div>

        <div className="kb-contact-right">
          <EnquiryForm />
          <OperationsCard />
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  const lines = text.split('|');
  return (
    <article>
      <span><Icon size={24} /></span>
      <div>
        <strong>{title}</strong>
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>
    </article>
  );
}

function MapPreview() {
  return (
    <div className="kb-map-preview" aria-label="Office area map preview">
      <span>Baner</span>
      <span>Pashan Rd</span>
      <span>Balewadi High Street</span>
      <MapPin size={46} />
    </div>
  );
}

function OperationsCard() {
  return (
    <section className="kb-operations">
      <h2>Serving Properties Across Pune</h2>
      <p>From our office in Baner, KARGAR teams look after societies, offices, campuses and plants across Pune.</p>
      <div>
        {servedPropertyTypes.map((type) => (
          <article key={type}>
            <Building2 size={34} />
            <strong>{type}</strong>
          </article>
        ))}
      </div>
      <KargarButton href="/sectors" variant="outline">View Sectors We Serve</KargarButton>
    </section>
  );
}

/**
 * Site-wide footer directory: each cluster's pillar plus the few pages flagged `showInFooter`,
 * and the company pages. Every other service page is linked from its pillar (property-type
 * cards), its siblings ("More in this topic"), the /services hub and relevant body copy, so the
 * footer no longer repeats every page and guide on every URL. Guides live under /resources.
 */
function FooterDirectory() {
  const linkClass = 'text-gray-300 hover:text-orange-300 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm';
  // The /services/* category hubs sit directly under "Services" so they get the same site-wide
  // link equity as every other page (they were previously only reachable from a handful of pages).
  const categoryLinks = Object.values(serviceCategories)
    .filter((category) => category.showInNavigation)
    .sort((a, b) => a.priority - b.priority)
    .map((category) => ({ label: category.title, href: `/services/${category.slug}` }));
  const companyLinks = [...navItems.filter((item) => item.href !== '/'), { label: 'Resources', href: '/resources' }]
    .flatMap((item) => (item.href === '/services' ? [item, ...categoryLinks] : [item]));
  return (
    <nav aria-label="Site directory" className="grid grid-cols-1 gap-8 border-b border-navy-800/80 pb-8 mb-6 sm:grid-cols-2 lg:grid-cols-5">
      {clusters.map((cluster) => (
        <div key={cluster.id}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">{cluster.label}</h2>
          <ul className="space-y-2 text-sm">
            {footerClusterPages(cluster.id).map((page) => (
              <li key={page.path}>
                <Link to={page.path} className={linkClass}>{page.breadcrumbLabel}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
        <ul className="space-y-2 text-sm">
          {companyLinks.map((item) => (
            <li key={item.href}>
              <Link to={item.href} className={linkClass}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-navy-950 text-gray-300 pt-8 pb-6 border-t border-navy-800/80">
      <div className="kb-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FooterDirectory />
        {/* Main Footer Row: Brand Area (40-45%) & Social Media Area (55-60%) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-6">
          {/* Left Area: Logo & Fazier Badge */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 shrink-0">
            <div
              onDoubleClick={() => navigate('/admin/login')}
              className="cursor-pointer select-none max-w-[220px] sm:max-w-[250px] w-full bg-white p-2.5 rounded-lg shadow-sm"
              aria-label="KARGAR Admin Portal Trigger"
            >
              <BrandLogo className="w-full h-auto" />
            </div>
            <div className="hidden sm:block h-8 w-[1px] bg-navy-800" aria-hidden="true" />
            <a
              href="https://fazier.com/launches/www.kargarbusinessservices.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KARGAR Facility Management on Fazier"
              className="inline-block transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded shrink-0"
            >
              <img
                src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light"
                width="200"
                alt="KARGAR Facility Management on Fazier"
                loading="lazy"
                decoding="async"
                className="max-w-[180px] sm:max-w-[200px] w-full h-auto flex-shrink-0"
              />
            </a>
          </div>

          {/* Right Area: Follow Us & Circular Social Media Icons */}
          <div className="flex flex-col items-center lg:items-end">
            <SocialLinks showHeading heading="FOLLOW US" align="center" />
          </div>
        </div>

        {/* Full-width Divider */}
        <div className="w-full h-[1px] bg-navy-800/80 my-2" aria-hidden="true" />

        {/* Centered Copyright Section */}
        <div className="pt-4 text-center text-xs text-gray-400 tracking-wide">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-orange-500 font-medium">KARGAR Facility Management</span>. All rights reserved.
            {' '}
            <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-gray-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <HomeHero />
      <RecognitionSection />
      <ClientStrip />
      <ServicesSection />
      <PuneServicesLinksSection />
      <CompanyProfileSection />
      <IndustriesSection />
      <ReviewsSection />
      <SupportBand />
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceCatalogSection />
      <PuneServicesLinksSection />
      <StatsBand />
    </>
  );
}

function PageIntroHero({
  breadcrumbLabel,
  eyebrow,
  heading,
  headingAccent,
  description,
  image,
}: {
  breadcrumbLabel: string;
  eyebrow: string;
  heading: string;
  headingAccent: string;
  description: ReactNode;
  image: string;
}) {
  return (
    <section className="kb-services-hero">
      <img src={image} alt="" aria-hidden="true" />
      <div className="kb-services-hero__shade" />
      <div className="kb-container kb-services-hero__inner">
        <div className="kb-services-hero__copy">
          <div className="kb-breadcrumb"><a href="/">Home</a><span>›</span><strong>{breadcrumbLabel}</strong></div>
          <p className="kb-eyebrow">{eyebrow}</p>
          <h1>{heading} <span>{headingAccent}</span></h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}

function CompanyProfilePage() {
  return (
    <>
      <PageIntroHero
        breadcrumbLabel="Company Profile"
        eyebrow="Company Profile"
        heading="KARGAR Company Profile:"
        headingAccent="Facility Management Built on Process and People"
        description={
          <>
            KARGAR Facility Management is a{' '}
            <Link to="/facility-management-company-pune" style={{ color: "#A74423", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "2px" }}>facility management company based in Pune</Link>
            , delivering integrated soft and hard facility services, from housekeeping and security to building maintenance, for residential societies, corporate offices, commercial complexes and institutes. Every site runs on our PURNA operating protocol, with trained teams, one point of coordination and full transparency on what deployed staff are paid.
          </>
        }
        image="/images/page/contact-building.webp"
      />
      <CompanyProfileSection />
      <SupportBand />
    </>
  );
}

function SectorsPage() {
  return (
    <>
      <PageIntroHero
        breadcrumbLabel="Sectors"
        eyebrow="Sectors We Serve"
        heading="Industries We Serve"
        headingAccent="Across Pune and PCMC"
        description={
          <>
            KARGAR provides{' '}
            <Link to="/facility-management-company-pune" style={{ color: "#A74423", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "2px" }}>facility management services in Pune</Link>{' '}
            for six sectors: housing societies, corporate offices, commercial complexes, educational institutes, healthcare
            facilities and manufacturing plants. Each runs differently, so we plan housekeeping, security and technical
            maintenance around the way your property is used.
          </>
        }
        image="/images/page/services-hero.webp"
      />
      <SectorsContent />
      <SupportBand />
    </>
  );
}

function SupportPage() {
  return (
    <>
      <PageIntroHero
        breadcrumbLabel="Support"
        eyebrow="Customer Support"
        heading="Facility Support"
        headingAccent="You Can Rely On"
        description={
          <>
            How to reach KARGAR, what to share when you enquire, and how{' '}
            <Link to="/housekeeping-services-pune" style={{ color: "#A74423", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "2px" }}>housekeeping</Link>
            , security and maintenance requests are coordinated at sites we manage across Pune and PCMC.
          </>
        }
        image="/images/page/hero-building.webp"
      />
      <SupportContent />
      <SupportBand />
    </>
  );
}

export function KargarSinglePage() {
  const { pathname } = useLocation();

  const isServices = pathname === '/services';
  const isContact = pathname === '/contact-us' || pathname === '/contact';
  const isCompanyProfile = pathname === '/company-profile';
  const isSectors = pathname === '/sectors';
  const isSupport = pathname === '/support';

  // /contact is a legacy alias for /contact-us (redirected at the edge in production);
  // canonicalize both to the same registry entry and URL so the SPA never emits duplicate metadata.
  const canonicalPath = pathname === '/contact' ? '/contact-us' : pathname;
  const seoEntry = getSeoEntry(canonicalPath);
  const breadcrumbLabel = isContact ? 'Contact Us' : isServices ? 'Services' : seoRouteLabel(pathname);
  // FAQPage JSON-LD mirrors the FAQ answers rendered visibly on these pages.
  const pageFaqs = isSectors ? sectorFaqs : isSupport ? supportFaqs : null;
  const pageSchema = pageFaqs
    ? [buildFAQSchema(pageFaqs.map((faq) => ({ question: faq.question, answer: stripInline(faq.answer) })))]
    : [];

  return (
    <div className="kargar-site kb-site">
      <SEO
        title={seoEntry.title}
        description={seoEntry.description}
        canonicalUrl={buildCanonicalUrl(canonicalPath)}
        robots={seoEntry.robots}
        breadcrumbItems={breadcrumbLabel ? [{ label: breadcrumbLabel, href: '#' }] : []}
        schema={pageSchema}
      />
      <Header activePath={pathname} />
      <main id="main-content" tabIndex={-1}>
        {isContact ? <ContactPage />
          : isServices ? <ServicesPage />
          : isCompanyProfile ? <CompanyProfilePage />
          : isSectors ? <SectorsPage />
          : isSupport ? <SupportPage />
          : <HomePage />}
      </main>
      <Footer />
    </div>
  );
}

function seoRouteLabel(pathname: string): string | undefined {
  switch (pathname) {
    case '/sectors':
      return 'Sectors';
    case '/company-profile':
      return 'Company Profile';
    case '/support':
      return 'Support';
    default:
      return undefined;
  }
}
