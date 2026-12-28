/**
 * POST /api/enquiry — Vercel Function that turns a website enquiry into an email to the
 * business-development inbox through the EmailJS REST API.
 *
 * The browser never sees the EmailJS private key and cannot choose the recipient, service,
 * template or credentials: all of them come from server environment variables. The request
 * body is validated strictly (unknown keys, such as `to_email`, are rejected).
 *
 * Env: VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY,
 *      EMAILJS_PRIVATE_KEY (required), ADMIN_EMAIL (optional, defaults to BD@kargar.co.in).
 */
import { z } from 'zod';

const DEFAULT_RECIPIENT = 'BD@kargar.co.in';
const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const EMAILJS_TIMEOUT_MS = 10_000;
/** A human needs at least this long to fill the form; faster submissions are treated as bots. */
const MIN_FILL_MS = 3_000;
/** The largest enquiry the form can send is about 13,000 characters. Bigger bodies are never parsed. */
const MAX_BODY_CHARS = 50_000;

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

/** Single-line text: trimmed, length-limited, no CR/LF (blocks header injection via subject/reply-to). */
const line = (max: number) =>
  z.string().trim().max(max).refine((v) => !/[\r\n]/.test(v), 'must be a single line');
const optionalLine = (max: number) => line(max).optional().default('');

/** Indian mobile (+91 / 91 / 0 prefix optional) or an international number in + form. */
export function normalisePhone(raw: string): string | null {
  const compact = raw.replace(/[\s\-().]/g, '');
  const indian = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(compact);
  if (indian) return `+91 ${indian[1].slice(0, 5)} ${indian[1].slice(5)}`;
  if (/^\+[1-9]\d{6,14}$/.test(compact)) return compact;
  return null;
}

export const enquirySchema = z
  .object({
    submissionId: z.string().uuid(),
    startedAt: z.number().int().positive(),
    /** Honeypot: hidden from people, filled by naive bots. */
    website: z.string().max(200).optional().default(''),
    name: line(100).pipe(z.string().min(2)),
    email: line(160).pipe(z.string().email()),
    phone: line(20).transform((v, ctx) => {
      const phone = normalisePhone(v);
      if (!phone) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'invalid phone number' });
      return phone ?? '';
    }),
    company: optionalLine(150),
    service: line(100).pipe(z.string().min(1)),
    team: optionalLine(60),
    location: optionalLine(120),
    message: z.string().trim().max(5000).optional().default(''),
    details: z.array(z.tuple([line(80), z.string().trim().max(300)])).max(12).optional().default([]),
    pageUrl: optionalLine(500),
    pageTitle: optionalLine(200),
    formName: optionalLine(60),
    ctaPage: optionalLine(200),
    landingPage: optionalLine(200),
    referrerHost: optionalLine(120),
    utmSource: optionalLine(100),
    utmMedium: optionalLine(100),
    utmCampaign: optionalLine(100),
  })
  .strict();

export type Enquiry = z.output<typeof enquirySchema>;

// ---------------------------------------------------------------------------
// Email content
// ---------------------------------------------------------------------------

/** Matches the quote detail that states headcount, if the chosen service asked for one. */
const MANPOWER_LABEL = /staff|guard|manpower|headcount|roles|people|technician/i;

export function formatIST(date: Date): string {
  return `${new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date)} IST`;
}

/**
 * The full lead as plain text. The live EmailJS template renders `{{message}}`, so the complete
 * lead goes there; the individual variables below serve a richer template.
 */
export function composeLeadSummary(e: Enquiry, submittedAt: string): string {
  const row = (label: string, value: string) => (value ? `${label}: ${value}` : null);
  const campaign = [e.utmSource, e.utmMedium, e.utmCampaign].filter(Boolean).join(' / ');
  return [
    'CUSTOMER DETAILS',
    row('Full name', e.name),
    row('Company', e.company),
    row('Mobile', e.phone),
    row('Email', e.email),
    row('Location', e.location),
    '',
    'REQUIREMENT DETAILS',
    row('Service required', e.service),
    row('Team', e.team),
    ...e.details.map(([label, value]) => (value ? `${label}: ${value}` : null)),
    'Message:',
    e.message || '(none)',
    '',
    'ENQUIRY SOURCE',
    row('Source page', e.pageTitle),
    row('Page URL', e.pageUrl),
    row('CTA page', e.ctaPage),
    row('First page visited', e.landingPage),
    row('Referred by', e.referrerHost),
    row('Campaign', campaign),
    row('Submitted', submittedAt),
    row('Enquiry ID', e.submissionId),
  ]
    .filter((r): r is string => r !== null)
    .join('\n');
}

export function buildTemplateParams(e: Enquiry, recipient: string, now: Date): Record<string, string> {
  const submittedAt = formatIST(now);
  return {
    to_email: recipient,
    reply_to: e.email,
    subject: `New Website Enquiry | ${e.service} | ${e.name} | Kargar`,
    name: e.name,
    company_name: e.company,
    email: e.email,
    phone: e.phone,
    service: e.service,
    team: e.team,
    location: e.location,
    city: '',
    manpower: e.details.find(([label]) => MANPOWER_LABEL.test(label))?.[1] ?? '',
    message: composeLeadSummary(e, submittedAt),
    customer_message: e.message,
    page_url: e.pageUrl,
    page_title: e.pageTitle,
    form_name: e.formName,
    submitted_at: submittedAt,
    time: submittedAt,
    utm_source: e.utmSource,
    utm_medium: e.utmMedium,
    utm_campaign: e.utmCampaign,
    enquiry_id: e.submissionId,
  };
}

// ---------------------------------------------------------------------------
// Abuse controls (per function instance)
// ---------------------------------------------------------------------------

// shortcut: in-memory, so limits and de-duplication hold per warm instance only; move to a
// shared store (Vercel KV / Upstash) if spam gets past it.
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();
const sentIds = new Map<string, number>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > RATE_MAX;
}

function alreadySent(id: string, now: number): boolean {
  for (const [key, at] of sentIds) if (now - at > RATE_WINDOW_MS) sentIds.delete(key);
  return sentIds.has(id);
}

/** Test hook: clears the per-instance state. */
export function resetAbuseState(): void {
  hits.clear();
  sentIds.clear();
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------

type Env = Record<string, string | undefined>;
type Reply =
  | { ok: true; ref?: string }
  | { ok: false; error: 'invalid' | 'rate_limited' | 'unavailable' | 'method_not_allowed'; ref?: string };

const json = (body: Reply, status: number) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export type FailureCategory =
  | 'EMAIL_CONFIG_MISSING' | 'EMAIL_AUTH_FAILED' | 'EMAIL_SERVICE_INVALID' | 'EMAIL_TEMPLATE_INVALID'
  | 'EMAIL_PROVIDER_REJECTED' | 'EMAIL_RATE_LIMITED' | 'EMAIL_QUOTA_EXCEEDED' | 'EMAIL_NETWORK_ERROR'
  | 'EMAIL_TIMEOUT' | 'EMAIL_RESPONSE_PARSE_ERROR' | 'EMAIL_UNKNOWN_ERROR';

/**
 * Maps an EmailJS rejection to a category for the logs. Only the status and a few fixed phrases are
 * read, so the category never carries customer data, credentials or the raw provider text.
 */
export function classifyUpstream(status: number, text: string): FailureCategory {
  const t = text.toLowerCase();
  if (status === 429) return 'EMAIL_RATE_LIMITED';
  if (status === 402 || /quota|limit.*(reached|exceeded)/.test(t)) return 'EMAIL_QUOTA_EXCEEDED';
  if (status === 401 || status === 403 || /private key|public key|strict mode|non-browser|origin/.test(t)) return 'EMAIL_AUTH_FAILED';
  if (/template/.test(t)) return 'EMAIL_TEMPLATE_INVALID';
  // 412 = the connected mailbox (e.g. Gmail OAuth) needs reconnecting; "service" = unknown service id.
  if (status === 412 || /service|reconnect|invalid grant|account/.test(t)) return 'EMAIL_SERVICE_INVALID';
  if (status === 400 || status === 404 || status === 422) return 'EMAIL_PROVIDER_REJECTED';
  return 'EMAIL_UNKNOWN_ERROR';
}

/** One structured, PII-free log line per stage; `ref` ties the lines of one enquiry together. */
function log(level: 'info' | 'warn' | 'error', fields: Record<string, string | number | undefined>): void {
  console[level](JSON.stringify({ evt: 'enquiry', env: process.env.VERCEL_ENV ?? 'local', ...fields }));
}

/** Env values pasted into dashboards often carry stray quotes, spaces or newlines. */
const clean = (v: string | undefined) => v?.trim().replace(/^["']+|["']+$/g, '').trim();

export async function handleEnquiry(request: Request, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<Response> {
  if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);

  const started = Date.now();
  const serviceId = clean(env.VITE_EMAILJS_SERVICE_ID);
  const templateId = clean(env.VITE_EMAILJS_TEMPLATE_ID);
  const publicKey = clean(env.VITE_EMAILJS_PUBLIC_KEY);
  const privateKey = clean(env.EMAILJS_PRIVATE_KEY);
  const recipient = clean(env.ADMIN_EMAIL) || DEFAULT_RECIPIENT;
  if (!serviceId || !templateId || !publicKey || !privateKey) {
    const missing = Object.entries({ VITE_EMAILJS_SERVICE_ID: serviceId, VITE_EMAILJS_TEMPLATE_ID: templateId, VITE_EMAILJS_PUBLIC_KEY: publicKey, EMAILJS_PRIVATE_KEY: privateKey })
      .filter(([, v]) => !v)
      .map(([k]) => k);
    log('error', { stage: 'config', category: 'EMAIL_CONFIG_MISSING', missing: missing.join(','), status: 503 });
    return json({ ok: false, error: 'unavailable' }, 503);
  }

  let body: unknown;
  try {
    if (!(request.headers.get('content-type') ?? '').includes('application/json')) throw new Error('content-type');
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) throw new Error('too large');
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    log('warn', { stage: 'validation', result: 'rejected', fields: parsed.error.issues.map((i) => i.path.join('.') || i.message).join(','), status: 400 });
    return json({ ok: false, error: 'invalid' }, 400);
  }
  const enquiry = parsed.data;
  const now = Date.now();
  /** Support reference: shown to the visitor and logged, so one enquiry can be traced end to end. */
  const ref = enquiry.submissionId.slice(0, 8);

  // Bots get a normal-looking success so they do not adapt; nothing is sent.
  if (enquiry.website || now - enquiry.startedAt < MIN_FILL_MS) {
    log('warn', { ref, stage: 'spam', result: 'filtered', status: 200 });
    return json({ ok: true }, 200);
  }
  // A retry of an enquiry this instance already delivered: do not email it twice.
  if (alreadySent(enquiry.submissionId, now)) return json({ ok: true, ref }, 200);

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip, now)) {
    log('warn', { ref, stage: 'rate_limit', status: 429 });
    return json({ ok: false, error: 'rate_limited', ref }, 429);
  }
  log('info', { ref, stage: 'emailjs_request' });

  try {
    const res = await fetchImpl(EMAILJS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: buildTemplateParams(enquiry, recipient, new Date(now)),
      }),
      signal: AbortSignal.timeout(EMAILJS_TIMEOUT_MS),
    });
    // EmailJS answers plain text ("OK" or an error sentence), not JSON: read it as text, never res.json().
    const text = await res.text().catch(() => '');
    if (!res.ok) {
      const category = classifyUpstream(res.status, text);
      log('error', { ref, stage: 'emailjs_response', upstreamStatus: res.status, category, ms: Date.now() - started, status: 502 });
      return json({ ok: false, error: 'unavailable', ref }, 502);
    }
    log('info', { ref, stage: 'emailjs_response', upstreamStatus: res.status, ms: Date.now() - started });
  } catch (error) {
    const timedOut = error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError');
    log('error', { ref, stage: 'emailjs_request', category: timedOut ? 'EMAIL_TIMEOUT' : 'EMAIL_NETWORK_ERROR', ms: Date.now() - started, status: 504 });
    return json({ ok: false, error: 'unavailable', ref }, 504);
  }

  sentIds.set(enquiry.submissionId, now);
  log('info', { ref, stage: 'accepted', status: 200, ms: Date.now() - started });
  return json({ ok: true, ref }, 200);
}

export default {
  fetch(request: Request) {
    return handleEnquiry(request);
  },
};
