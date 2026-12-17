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
type Reply = { ok: true } | { ok: false; error: 'invalid' | 'rate_limited' | 'unavailable' | 'method_not_allowed' };

const json = (body: Reply, status: number) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function handleEnquiry(request: Request, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<Response> {
  if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);

  const serviceId = env.VITE_EMAILJS_SERVICE_ID;
  const templateId = env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY;
  const privateKey = env.EMAILJS_PRIVATE_KEY;
  const recipient = env.ADMIN_EMAIL?.trim() || DEFAULT_RECIPIENT;
  if (!serviceId || !templateId || !publicKey || !privateKey) {
    const missing = Object.entries({ VITE_EMAILJS_SERVICE_ID: serviceId, VITE_EMAILJS_TEMPLATE_ID: templateId, VITE_EMAILJS_PUBLIC_KEY: publicKey, EMAILJS_PRIVATE_KEY: privateKey })
      .filter(([, v]) => !v)
      .map(([k]) => k);
    console.error('[enquiry] missing configuration:', missing.join(', '));
    return json({ ok: false, error: 'unavailable' }, 503);
  }

  let body: unknown;
  try {
    if (!(request.headers.get('content-type') ?? '').includes('application/json')) throw new Error('content-type');
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    console.warn('[enquiry] rejected:', parsed.error.issues.map((i) => i.path.join('.') || i.message).join(', '));
    return json({ ok: false, error: 'invalid' }, 400);
  }
  const enquiry = parsed.data;
  const now = Date.now();

  // Bots get a normal-looking success so they do not adapt; nothing is sent.
  if (enquiry.website || now - enquiry.startedAt < MIN_FILL_MS) {
    console.warn('[enquiry] spam filtered');
    return json({ ok: true }, 200);
  }
  // A retry of an enquiry this instance already delivered: do not email it twice.
  if (alreadySent(enquiry.submissionId, now)) return json({ ok: true }, 200);

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip, now)) return json({ ok: false, error: 'rate_limited' }, 429);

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
    if (!res.ok) {
      // EmailJS error text names the cause (e.g. non-browser API disabled) and carries no secrets.
      console.error('[enquiry] EmailJS rejected:', res.status, (await res.text()).slice(0, 200));
      return json({ ok: false, error: 'unavailable' }, 502);
    }
  } catch (error) {
    console.error('[enquiry] EmailJS request failed:', error instanceof Error ? error.name : 'unknown');
    return json({ ok: false, error: 'unavailable' }, 504);
  }

  sentIds.set(enquiry.submissionId, now);
  console.info('[enquiry] accepted by EmailJS:', enquiry.submissionId);
  return json({ ok: true }, 200);
}

export default {
  fetch(request: Request) {
    return handleEnquiry(request);
  },
};
