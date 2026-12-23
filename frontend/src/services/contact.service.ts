/**
 * Contact service — handles the complete proposal submission flow.
 *
 * Flow:
 *   1. Validate input
 *   2. Save into Supabase (skipped when a retry's lead is already stored)
 *   3. Ask POST /api/enquiry to email the lead to the business-development inbox
 *   4. Return whether the lead was stored and whether the email was accepted
 *
 * Business rule: a stored lead is never deleted because the email failed, and a retry after an
 * email failure does not store the lead a second time.
 */
import { getSupabase } from '@/supabase/lazy';
import type { Json } from '@/supabase/types';
import { sendEnquiryNotification, type EmailFailure } from '@/services/email.service';
import { LOCALITY_FIELD, enquiryServicesById, isEnquiryServiceId, type EnquiryTeam } from '@/features/enquiry/enquiryServices';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  /** Page path of the CTA that opened the form, e.g. "/security-services-pune". */
  service?: string;
  /** Enquiry taxonomy id chosen (or preselected) in the form, e.g. "security". */
  enquiryService?: string;
  /** First page of the visitor's session and its external referrer host. */
  landingPage?: string;
  referrerHost?: string;
  source?: string;
  campaign?: string;
  category?: string;
  ctaPosition?: string;
  /** Optional, service-specific quote details: label → answer. */
  details?: Record<string, string>;
  message: string;
  /** Delivery metadata for the notification email (see EnquiryNotification). */
  submissionId: string;
  startedAt: number;
  website?: string;
  pageUrl?: string;
  pageTitle?: string;
  formName?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

/** Display form of the lead's service context, shared by the DB record and the notification email. */
export interface EnquiryContext {
  serviceLabel: string;
  team: EnquiryTeam;
  details: [string, string][];
}

const clip = (value: string | undefined, max: number): string => value?.trim().slice(0, max) ?? '';

export function resolveEnquiryContext(input: Pick<ContactSubmission, 'enquiryService' | 'details'>): EnquiryContext {
  const id = input.enquiryService && isEnquiryServiceId(input.enquiryService) ? input.enquiryService : 'other';
  const service = enquiryServicesById[id];
  const details = Object.entries(input.details ?? {})
    .map(([label, value]): [string, string] => [clip(label, 80), clip(value, 300)])
    .filter(([label, value]) => label !== '' && value !== '')
    .slice(0, 12);
  return { serviceLabel: service.label, team: service.team, details };
}

/**
 * Lead attribution stored in `contact_messages.metadata` (existing JSONB column, no migration):
 * the requested service and receiving team, the CTA page and first landing page, campaign,
 * category, CTA position and the optional quote details. Empty values are dropped.
 */
function buildMetadata(input: ContactSubmission, context: EnquiryContext): Json {
  const entries: [string, string | undefined][] = [
    ['enquiry_service', input.enquiryService],
    ['enquiry_service_label', context.serviceLabel],
    ['team', context.team],
    ['service', input.service],
    ['landing_page', input.landingPage],
    ['referrer_host', input.referrerHost],
    ['campaign', input.campaign],
    ['category', input.category],
    ['cta_position', input.ctaPosition],
  ];
  const flat = Object.fromEntries(
    entries.map(([key, value]): [string, string] => [key, clip(value, 200)]).filter(([, value]) => value !== ''),
  );
  return context.details.length ? { ...flat, details: Object.fromEntries(context.details) } : flat;
}

/** The DB requires a 10–5000 character message; a buyer may enquire with only the structured fields. */
function resolveMessage(message: string, context: EnquiryContext): string {
  const trimmed = message.trim();
  if (trimmed.length >= 10) return trimmed.slice(0, 5000);
  const fallback = `Enquiry for ${context.serviceLabel}. No additional message.`;
  return trimmed ? `${trimmed} (${fallback})` : fallback;
}

export interface ContactResult {
  /** The lead row is in Supabase (now or by an earlier attempt). */
  stored: boolean;
  /** EmailJS accepted the notification email. Only this counts as a successful submission. */
  emailSent: boolean;
  emailFailure?: EmailFailure;
  /** Support reference from the server, for the visitor to quote. */
  emailRef?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Indian mobile (+91 / 91 / 0 prefix optional) or an international number in + form.
 * Same rule as normalisePhone in api/enquiry.ts, which re-checks it on the server.
 */
export function isValidPhone(raw: string): boolean {
  const compact = raw.replace(/[\s\-().]/g, '');
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(compact) || /^\+[1-9]\d{6,14}$/.test(compact);
}

export function isValidEmail(raw: string): boolean {
  return EMAIL_PATTERN.test(raw.trim());
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Throws only for invalid input. Storage and email failures are reported in the result, so the
 * caller can keep the visitor's data and retry with `alreadyStored` set.
 */
export async function submitContactMessage(input: ContactSubmission, options: { alreadyStored?: boolean } = {}): Promise<ContactResult> {
  // ---- Validate ----
  if (input.name.trim().length < 2 || !input.email.trim()) {
    throw new Error('Name and email are required fields.', { cause: input.name.trim().length < 2 ? 'name' : 'email' });
  }
  if (!isValidEmail(input.email)) {
    throw new Error('Please enter a valid email address.', { cause: 'email' });
  }
  if (!input.phone || !isValidPhone(input.phone)) {
    throw new Error('Please enter a valid mobile number: 10 digits, or with +91.', { cause: 'phone' });
  }

  const context = resolveEnquiryContext(input);
  const message = resolveMessage(input.message, context);
  // Subject must be 5–200 characters (DB constraint).
  const explicitSubject = input.subject?.trim() ?? '';
  const resolvedSubject = (explicitSubject.length >= 5 ? explicitSubject : `Proposal request: ${context.serviceLabel}`).slice(0, 200);

  // ---- 1. Save to Supabase ----
  let stored = options.alreadyStored === true;
  if (!stored) {
    const { error: dbError } = await (await getSupabase())
      .from('contact_messages')
      .insert({
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone.trim() || null,
        company: input.company?.trim() || null,
        subject: resolvedSubject,
        message,
        status: 'new',
        priority: 'medium',
        source: input.source?.trim() || 'website',
        metadata: buildMetadata(input, context),
      }); // No .select(): the anon key cannot read rows back, by design.
    stored = !dbError;
    // The email below still carries the lead to the inbox, so a DB outage does not lose it.
    if (dbError) console.error('[Contact] Database insert failed:', dbError.code ?? dbError.message);
  }

  // ---- 2. Email the business-development inbox via the server ----
  const emailResult = await sendEnquiryNotification({
    submissionId: input.submissionId,
    startedAt: input.startedAt,
    website: input.website ?? '',
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    company: clip(input.company, 150),
    service: context.serviceLabel,
    team: context.team,
    location: clip(input.details?.[LOCALITY_FIELD.label], 120),
    message: input.message.trim().slice(0, 5000),
    details: context.details.filter(([label]) => label !== LOCALITY_FIELD.label),
    pageUrl: clip(input.pageUrl, 500),
    pageTitle: clip(input.pageTitle, 200),
    formName: clip(input.formName, 60),
    ctaPage: clip(input.service, 200),
    landingPage: clip(input.landingPage, 200),
    referrerHost: clip(input.referrerHost, 120),
    utmSource: clip(input.utmSource, 100),
    utmMedium: clip(input.utmMedium, 100),
    utmCampaign: clip(input.utmCampaign, 100),
  });

  if (!emailResult.success) {
    if (stored) console.warn('[Contact] Email notification failed — database record preserved.');
    return { stored, emailSent: false, emailFailure: emailResult.reason, emailRef: emailResult.ref };
  }
  return { stored, emailSent: true };
}
