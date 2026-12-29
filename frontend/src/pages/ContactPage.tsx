import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, BadgeCheck, Building2, Clock, Globe, Mail, MapPin, Phone, Users, type LucideIcon } from 'lucide-react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { Header, Footer } from '@/components/layout/SiteChrome';
import { SEO } from '@/components/seo/SEO';
import { contactDetails } from '@/config/contact';
import { staticSrcSet } from '@/config/responsiveImages';
import { EnquiryForm } from '@/features/enquiry/components/EnquiryForm';
import { getSeoEntry } from '@/features/seo/registry';
import { useBusinessPhone } from '@/hooks/useBusinessPhone';
import { buildCanonicalUrl } from '@/lib/seo/canonical';

interface FeatureItem {
  title: string;
  text: string;
  icon: LucideIcon;
}

// No response-time commitment: none is stated in KARGAR's Company Profile or Brochure.
const contactHighlights: FeatureItem[] = [
  { title: 'Office Hours', text: 'Mon - Sat: 09:00 AM - 06:00 PM', icon: Clock },
  { title: 'Expert Support', text: 'Talk to our facility management experts', icon: Users },
  { title: 'Trusted Partner', text: 'Reliable solutions for your business', icon: BadgeCheck },
];

// Property types from the Company Profile (p.3-4), plus warehouses (owner, 2026-12-29). KARGAR's documented footprint is Pune only.
const servedPropertyTypes = ['Residential Societies', 'Corporate Offices', 'Commercial Complexes', 'Educational Institutes', 'Plants and Warehouses'];

function ContactSection() {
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
              <p>Reach out to us using any of the following channels. Already a KARGAR client? See <Link to="/support" className="font-semibold underline underline-offset-2 focus-ring rounded-sm">facility support</Link> for site requests and escalations.</p>
              <OptimizedImage
                src="/images/page/contact-building.webp"
                srcSet={staticSrcSet('/images/page/contact-building.webp')}
                sizes="(min-width: 1024px) 400px, 100vw"
                alt="Modern commercial office building"
                showBlur={false}
              />
            </div>
            <div className="kb-info-list">
              <ContactInfo icon={MapPin} title="Our Office" text={`${contactDetails.address.display}, India`}>
                <p><Link to="/housekeeping-services-baner" className="font-semibold underline underline-offset-2 focus-ring rounded-sm">Request a Baner housekeeping survey</Link></p>
              </ContactInfo>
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

function ContactInfo({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children?: ReactNode }) {
  const lines = text.split('|');
  return (
    <article>
      <span><Icon size={24} /></span>
      <div>
        <strong>{title}</strong>
        {lines.map((line) => <p key={line}>{line}</p>)}
        {children}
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
      <Link className="kb-btn kb-btn--outline" to="/sectors">
        View Sectors We Serve
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}

/** /contact-us, in its own chunk so the enquiry form does not wait for the home page's code. */
export function ContactPage() {
  const seoEntry = getSeoEntry('/contact-us');
  return (
    <div className="kargar-site kb-site">
      <SEO
        title={seoEntry.title}
        description={seoEntry.description}
        canonicalUrl={buildCanonicalUrl('/contact-us')}
        robots={seoEntry.robots}
        breadcrumbItems={[{ label: 'Contact Us', href: '#' }]}
      />
      <Header activePath="/contact-us" />
      <main id="main-content" tabIndex={-1}>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
