import { type SyntheticEvent, useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import toast from 'react-hot-toast';
import { Loader2, Lock, Send } from 'lucide-react';
import { submitContactMessage } from '@/services/contact.service';
import { trackFormStart, trackFormSubmission } from '@/lib/analytics';
import { isPrerendering } from '@/lib/prerender';
import { getLandingAttribution } from '@/lib/landingAttribution';
import { contactDetails } from '@/config/contact';
import { punePagesByPath } from '@/features/pune-landing/config/punePages';
import {
  LOCALITY_FIELD,
  enquiryServices,
  enquiryServicesById,
  isEnquiryServiceId,
  type EnquiryField,
  type EnquiryServiceId,
} from '../enquiryServices';

export const SUCCESS_MESSAGE =
  'Thank you for contacting Kargar Business Services Pvt Ltd. Your enquiry has been submitted successfully. Our Business Development Team will connect with you shortly.';
/** Lead is saved but the notification email did not go out: tell the truth and stop a duplicate resubmit. */
export const RECORDED_MESSAGE = `Thank you. Your enquiry has been recorded. There is no need to submit it again. For urgent assistance, please contact ${contactDetails.email}.`;
export const ERROR_MESSAGE = `Unable to submit your enquiry at the moment. Please try again or contact us directly at ${contactDetails.email}.`;

/** react-hot-toast has its own live region; the inline status already announces the result. */
const SILENT_TOAST = { ariaProps: { role: 'status' as const, 'aria-live': 'off' as const } };

/** Lower-cases the first letter for use mid-sentence, but keeps acronyms such as "HVAC" or "STP". */
function inSentence(label: string): string {
  return /^[A-Z][a-z]/.test(label) ? label.charAt(0).toLowerCase() + label.slice(1) : label;
}

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

/** Preselect the service from the page that opened the form (its path is the `service` param). */
function resolveInitialService(serviceParam: string, enquiryParam: string): EnquiryServiceId | '' {
  if (isEnquiryServiceId(enquiryParam)) return enquiryParam;
  const page = punePagesByPath[serviceParam];
  return page ? page.enquiryService : '';
}

/** Collects the optional, service-specific answers as label → value, skipping blanks. */
function collectDetails(formData: FormData, fields: EnquiryField[]): Record<string, string> {
  const details: Record<string, string> = {};
  const locality = formString(formData, LOCALITY_FIELD.name);
  if (locality) details[LOCALITY_FIELD.label] = locality;
  for (const field of fields) {
    const value =
      field.type === 'checkboxes'
        ? formData.getAll(field.name).filter((v): v is string => typeof v === 'string').join(', ')
        : formString(formData, field.name);
    if (value) details[field.label] = value;
  }
  return details;
}

function DetailField({ field, idPrefix }: { field: EnquiryField; idPrefix: string }) {
  const id = `${idPrefix}-${field.name}`;
  if (field.type === 'checkboxes') {
    return (
      <fieldset className="kb-enquiry-checks">
        <legend>{field.label}</legend>
        <div>
          {field.options.map((option) => (
            <label key={option} className="kb-enquiry-check">
              <input type="checkbox" name={field.name} value={option} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  if (field.type === 'select') {
    return (
      <label htmlFor={id}>
        {field.label}
        <select id={id} name={field.name} defaultValue="">
          <option value="">Select (optional)</option>
          {field.options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <label htmlFor={id}>
      {field.label}
      <input id={id} name={field.name} inputMode={field.inputMode} placeholder={field.placeholder} autoComplete="off" />
    </label>
  );
}

/**
 * The enquiry form on /contact-us. Required: name, email, phone and the service. Everything that
 * shapes the quote (property type, posts, area, equipment...) is optional, so a buyer can enquire
 * before a site survey. The service is preselected from the landing page that opened the form,
 * and the lead carries that service, its receiving team and the visitor's first landing page.
 */
export function EnquiryForm() {
  const idPrefix = useId();
  const [searchParams] = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ tone: 'success' | 'error'; text: string; field?: string } | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  /** One id per enquiry, kept across retries so the server never emails the same lead twice. */
  const submissionIdRef = useRef('');
  const startedAtRef = useRef(0);
  const formStartSentRef = useRef(false);
  /** Form contents whose lead is already in Supabase after an email failure; a retry skips the insert. */
  const storedFingerprintRef = useRef<string | null>(null);

  useEffect(() => {
    submissionIdRef.current = crypto.randomUUID();
    startedAtRef.current = Date.now();
  }, []);

  const serviceParam = searchParams.get('service') ?? '';
  const sourceParam = searchParams.get('source') ?? '';
  const campaignParam = searchParams.get('campaign') ?? '';
  const categoryParam = searchParams.get('category') ?? '';
  const ctaPosition = searchParams.get('cta_position') ?? '';
  const initialService = resolveInitialService(serviceParam, searchParams.get('enquiry') ?? '');
  // A locality page (e.g. /housekeeping-services-baner) pre-fills its locality; the visitor can edit it.
  const initialLocality = punePagesByPath[serviceParam]?.locality?.name ?? '';
  const [selected, setSelected] = useState<EnquiryServiceId | ''>(initialService);

  // A new CTA click while already on /contact-us changes the params without remounting.
  useEffect(() => { setSelected(initialService); }, [initialService]);

  useEffect(() => {
    if (window.location.hash !== '#contact-form' && !serviceParam) return;
    const timer = window.setTimeout(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('contact-form')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      headingRef.current?.focus({ preventScroll: true });
    }, 100);
    return () => { window.clearTimeout(timer); };
  }, [serviceParam]);

  const service = selected ? enquiryServicesById[selected] : null;

  const onFirstChange = () => {
    if (formStartSentRef.current) return;
    formStartSentRef.current = true;
    trackFormStart({
      service: serviceParam,
      source: sourceParam,
      cta_position: ctaPosition,
      ...(initialLocality ? { locality: initialLocality } : {}),
    });
  };

  const onSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    // aria-disabled (not disabled) keeps focus on the button while sending; this guard blocks
    // a double submit.
    if (isSubmitting) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const enquiryService = formString(formData, 'enquiry_service');
    const chosen = isEnquiryServiceId(enquiryService) ? enquiryServicesById[enquiryService] : enquiryServicesById.other;
    const landing = getLandingAttribution();
    const utm = new URLSearchParams(window.location.search);
    const submission = {
      name: formString(formData, 'name'),
      email: formString(formData, 'email'),
      phone: formString(formData, 'phone'),
      company: formString(formData, 'company'),
      service: formString(formData, 'service'),
      enquiryService: chosen.id,
      landingPage: landing?.landingPage,
      referrerHost: landing?.referrerHost,
      source: formString(formData, 'source'),
      campaign: formString(formData, 'campaign'),
      category: formString(formData, 'category'),
      ctaPosition: formString(formData, 'cta_position'),
      details: collectDetails(formData, chosen.fields),
      message: formString(formData, 'message'),
      submissionId: submissionIdRef.current,
      startedAt: startedAtRef.current,
      website: formString(formData, 'website'),
      pageUrl: window.location.href,
      pageTitle: document.title,
      formName: 'contact-us-enquiry',
      utmSource: utm.get('utm_source') ?? '',
      utmMedium: utm.get('utm_medium') ?? '',
      utmCampaign: utm.get('utm_campaign') ?? '',
    };
    // What the visitor entered; a retry with the same contents must not insert a second DB row.
    const fingerprint = JSON.stringify({ ...submission, submissionId: '', startedAt: 0 });

    let invalidField: string | undefined;
    setIsSubmitting(true);
    setStatus(null);
    try {
      const result = await submitContactMessage(submission, { alreadyStored: storedFingerprintRef.current === fingerprint });

      // Saved lead + email not accepted for a server-side reason (not a validation or rate-limit refusal):
      // the team can still see it in the database, so do not ask the visitor to submit again.
      if (!result.emailSent && result.stored && result.emailFailure !== 'invalid' && result.emailFailure !== 'rate_limited') {
        setStatus({ tone: 'success', text: result.emailRef ? `${RECORDED_MESSAGE} Reference: ${result.emailRef}.` : RECORDED_MESSAGE });
        toast.success('Enquiry recorded.', SILENT_TOAST);
        form.reset();
        setSelected(initialService);
        storedFingerprintRef.current = null;
        submissionIdRef.current = crypto.randomUUID();
        startedAtRef.current = Date.now();
        return;
      }

      if (!result.emailSent) {
        // Keep everything the visitor typed; a retry re-sends the email without a second DB row.
        storedFingerprintRef.current = result.stored ? fingerprint : null;
        setStatus({ tone: 'error', text: ERROR_MESSAGE });
        toast.error('Unable to submit your enquiry. Please try again.', SILENT_TOAST);
        return;
      }

      setStatus({ tone: 'success', text: SUCCESS_MESSAGE });
      toast.success('Enquiry submitted. Our team will contact you shortly.', SILENT_TOAST);

      // Only reached after the email is accepted. No personal data: ids and site paths only.
      trackFormSubmission({
        service: formString(formData, 'service'),
        enquiry_service: chosen.id,
        team: chosen.team,
        landing_page: landing?.landingPage,
        source: formString(formData, 'source'),
        campaign: formString(formData, 'campaign'),
        cta_position: formString(formData, 'cta_position'),
        ...(initialLocality ? { locality: initialLocality } : {}),
      });

      form.reset();
      setSelected(initialService);
      storedFingerprintRef.current = null;
      submissionIdRef.current = crypto.randomUUID();
      startedAtRef.current = Date.now();
    } catch (error) {
      // Thrown only for invalid input; the message and `cause` say which field to fix.
      const message = error instanceof Error ? error.message : ERROR_MESSAGE;
      invalidField = error instanceof Error && typeof error.cause === 'string' ? error.cause : undefined;
      setStatus({ tone: 'error', text: message, field: invalidField });
      toast.error(message, SILENT_TOAST);
    } finally {
      setIsSubmitting(false);
      const input = invalidField ? form.elements.namedItem(invalidField) : null;
      (input instanceof HTMLElement ? input : statusRef.current)?.focus();
    }
  };

  /** Ties a service-level validation error to the field it names. */
  const fieldError = (field: string, hintId?: string) => {
    const invalid = status?.field === field;
    return {
      'aria-invalid': invalid || undefined,
      'aria-describedby': [hintId, invalid && `${idPrefix}-status`].filter(Boolean).join(' ') || undefined,
    };
  };

  // Inert in the prerendered HTML until the app starts. Before that, typed text would be lost when
  // React takes over, and Send would submit by GET and put the visitor's details in the URL.
  return (
    <form className="kb-contact-form" id="contact-form" inert={isPrerendering} onSubmit={onSubmit} onChange={onFirstChange} aria-describedby={`${idPrefix}-intro`}>
      <input type="hidden" name="category" value={categoryParam} />
      <input type="hidden" name="service" value={serviceParam} />
      <input type="hidden" name="source" value={sourceParam} />
      <input type="hidden" name="campaign" value={campaignParam} />
      <input type="hidden" name="cta_position" value={ctaPosition} />
      {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped server-side. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>

      <h2 ref={headingRef} tabIndex={-1}>Request a Proposal</h2>
      <p id={`${idPrefix}-intro`}>
        Fields marked <b aria-hidden="true">*</b><span className="sr-only">with an asterisk</span> are required. The optional details help us prepare a useful proposal; skip anything you do not know yet.
      </p>

      <div className="kb-form-grid">
        <label htmlFor={`${idPrefix}-name`}>
          <span>Full name <b aria-hidden="true">*</b></span>
          <input id={`${idPrefix}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100} {...fieldError('name')} />
        </label>
        <label htmlFor={`${idPrefix}-phone`}>
          <span>Phone number <b aria-hidden="true">*</b></span>
          <input id={`${idPrefix}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={8} maxLength={20} {...fieldError('phone', `${idPrefix}-phone-hint`)} />
          <small id={`${idPrefix}-phone-hint`} className="kb-field-hint">10-digit mobile, or with +91</small>
        </label>
        <label htmlFor={`${idPrefix}-email`}>
          <span>Email address <b aria-hidden="true">*</b></span>
          <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" required maxLength={160} {...fieldError('email')} />
        </label>
        <label htmlFor={`${idPrefix}-company`}>
          Company or society name
          <input id={`${idPrefix}-company`} name="company" autoComplete="organization" maxLength={150} />
        </label>
      </div>

      <div className="kb-form-grid">
        <label htmlFor={`${idPrefix}-service`}>
          <span>Service required <b aria-hidden="true">*</b></span>
          <select
            id={`${idPrefix}-service`}
            name="enquiry_service"
            required
            aria-describedby={`${idPrefix}-service-hint`}
            value={selected}
            onChange={(e) => { setSelected(isEnquiryServiceId(e.target.value) ? e.target.value : ''); }}
          >
            <option value="">Select a service</option>
            {enquiryServices.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
          <small id={`${idPrefix}-service-hint`} className="kb-field-hint">Optional questions for the chosen service appear below. Changing the service clears them.</small>
        </label>
        <label htmlFor={`${idPrefix}-locality`}>
          {LOCALITY_FIELD.label}
          <input key={initialLocality} id={`${idPrefix}-locality`} name={LOCALITY_FIELD.name} defaultValue={initialLocality} placeholder={LOCALITY_FIELD.placeholder} autoComplete="address-level3" maxLength={120} />
        </label>
      </div>

      {service && service.fields.length > 0 && (
        // Keyed by service so switching services clears answers that no longer apply.
        <fieldset key={service.id} className="kb-enquiry-details" aria-describedby={service.detailsIntro ? `${idPrefix}-details-intro` : undefined}>
          <legend>Optional details for {inSentence(service.label)}</legend>
          {service.detailsIntro && <p id={`${idPrefix}-details-intro`}>{service.detailsIntro}</p>}
          <div className="kb-form-grid">
            {service.fields.map((field) => (
              <DetailField key={field.name} field={field} idPrefix={idPrefix} />
            ))}
          </div>
        </fieldset>
      )}

      <label htmlFor={`${idPrefix}-message`}>
        Anything else we should know?
        <textarea id={`${idPrefix}-message`} name="message" rows={4} maxLength={4000} placeholder="Current setup, timelines, or questions for our team" />
      </label>

      <button className="kb-btn kb-btn--primary" type="submit" aria-disabled={isSubmitting}>
        {isSubmitting ? (
          <>Submitting... <Loader2 size={18} aria-hidden="true" className="animate-spin motion-reduce:animate-none" /></>
        ) : (
          <>Send Enquiry <Send size={18} aria-hidden="true" /></>
        )}
      </button>

      <div ref={statusRef} id={`${idPrefix}-status`} tabIndex={-1} role="status" aria-live="polite" className={status ? `kb-enquiry-status kb-enquiry-status--${status.tone}` : 'sr-only'}>
        {status?.text ?? (isSubmitting ? 'Submitting your enquiry' : '')}
      </div>

      <small><Lock size={15} aria-hidden="true" /> We use these details only to respond to your enquiry. See our <a href="/privacy-policy">privacy policy</a>.</small>
    </form>
  );
}
