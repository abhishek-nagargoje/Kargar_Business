/**
 * Email service — asks the server (POST /api/enquiry) to email the lead to the business-
 * development inbox. The server holds the EmailJS credentials and the recipient address; the
 * browser only sends the enquiry itself.
 *
 * No UI, no toast, no DOM logic. Never retries on its own: a retry could duplicate the lead.
 */

export interface EnquiryNotification {
  /** Stays the same across retries of one enquiry, so the server can drop duplicates. */
  submissionId: string;
  /** When the visitor opened the form (ms since epoch), for the server's bot check. */
  startedAt: number;
  /** Honeypot field value; empty for people. */
  website: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  team: string;
  location: string;
  message: string;
  details: [string, string][];
  pageUrl: string;
  pageTitle: string;
  formName: string;
  ctaPage: string;
  landingPage: string;
  referrerHost: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

export type EmailFailure = 'invalid' | 'rate_limited' | 'unavailable' | 'network' | 'timeout';
export type EmailResult = { success: true } | { success: false; reason: EmailFailure; ref?: string };

const REQUEST_TIMEOUT_MS = 15_000;
const FAILURES: EmailFailure[] = ['invalid', 'rate_limited', 'unavailable'];

export async function sendEnquiryNotification(input: EnquiryNotification): Promise<EmailResult> {
  let response: Response;
  try {
    response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
    return { success: false, reason: timedOut ? 'timeout' : 'network' };
  }

  const body = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; ref?: string } | null;
  if (response.ok && body?.ok === true) return { success: true };
  const reason = FAILURES.find((f) => f === body?.error) ?? 'unavailable';
  const ref = typeof body?.ref === 'string' ? body.ref : undefined;
  console.warn('[Enquiry] Email notification not accepted:', response.status, reason, ref ?? '');
  return { success: false, reason, ref };
}
