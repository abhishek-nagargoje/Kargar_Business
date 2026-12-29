import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, Clock, Mail, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { useBusinessPhone } from '@/hooks/useBusinessPhone';
import { contactDetails, telHref } from '@/config/contact';
import { useContactNavigation } from '@/features/services/hooks/useContactNavigation';
import { clusters, footerClusterPages, punePagesByPath } from '@/features/pune-landing/config/pageIndex';
import { serviceCategories } from '@/features/services/config';

/**
 * Site header and footer shared by every public page. They live apart from the home page module so
 * a landing page or guide does not download the home page's animation, carousel and review code.
 */

interface NavItem {
  label: string;
  href: string;
  children?: string[];
}



const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Company Profile', href: '/company-profile' },
  { label: 'Support', href: '/support' },
  { label: 'Contact Us', href: '/contact-us' },
];

function isActiveRoute(currentPath: string, href: string) {
  if (href === '/') return currentPath === '/';
  if (href === '/contact-us') return currentPath === '/contact-us' || currentPath === '/contact';
  // Category/service detail pages and the Pune service pages all sit under "Services" in the IA.
  if (href === '/services') return currentPath === '/services' || currentPath.startsWith('/services/') || currentPath in punePagesByPath;
  return currentPath === href;
}

export function Header({ activePath }: { activePath: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // The menu sits before its button in the page, so without this Tab would go to the page under the open menu.
  useEffect(() => { if (isOpen) menuRef.current?.querySelector('a')?.focus(); }, [isOpen]);
  const contactPage = activePath === '/contact' || activePath === '/contact-us';
  const { navigateToContact, contactHref } = useContactNavigation();
  const topbarPhone = useBusinessPhone(contactPage ? '+91 78218 44591' : '+91-7821844591');
  const navPhone = useBusinessPhone('+91-7821844591');

  return (
    <header
      className="kb-header"
      onKeyDown={(e) => { if (isOpen && e.key === 'Escape') { setIsOpen(false); toggleRef.current?.focus(); } }}
      // No relatedTarget means a tap or a window switch, not Tab: closing then would lose the tap in Safari.
      onBlur={(e) => { if (isOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false); }}
    >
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

          <nav ref={menuRef} className={`kb-menu ${isOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <div className="kb-menu__item" key={item.label}>
                <Link
                  className={isActiveRoute(activePath, item.href) ? 'is-active' : undefined}
                  aria-current={activePath === item.href ? 'page' : undefined}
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
              ref={toggleRef}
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
          {/* Left Area: Logo. The Fazier launch badge was removed on 2026-12-17: its listing URL returned 404. */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 shrink-0">
            <div
              onDoubleClick={() => navigate('/admin/login')}
              className="cursor-pointer select-none max-w-[220px] sm:max-w-[250px] w-full bg-white p-2.5 rounded-lg shadow-sm"
            >
              <BrandLogo className="w-full h-auto" />
            </div>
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

