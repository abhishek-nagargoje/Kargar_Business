export interface ContactNavigationOptions {
  category?: string;
  service?: string;
  source?: string;
  campaign?: string;
  ctaPosition?: string;
  /** Enquiry service id to preselect on the form (used where `service` is not a Pune landing page). */
  enquiry?: string;
  /** Locality of the page that opened the form (analytics only; never a URL param). */
  locality?: string;
}
