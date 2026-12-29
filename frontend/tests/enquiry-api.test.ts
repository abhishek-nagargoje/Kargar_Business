/**
 * Tests for POST /api/enquiry with a mocked EmailJS endpoint (no real email is sent).
 *   npm test
 */
import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { classifyUpstream, formatIST, handleEnquiry, normalisePhone, resetAbuseState } from '../api/enquiry.ts';

const ENV = {
  VITE_EMAILJS_SERVICE_ID: 'svc_test',
  VITE_EMAILJS_TEMPLATE_ID: 'tpl_test',
  VITE_EMAILJS_PUBLIC_KEY: 'pub_test',
  EMAILJS_PRIVATE_KEY: 'priv_test',
};

let ip = 0;
const valid = () => ({
  submissionId: crypto.randomUUID(),
  startedAt: Date.now() - 20_000,
  website: '',
  name: 'Asha Patil',
  email: 'asha@example.com',
  phone: '98765 43210',
  company: 'Acme Society',
  service: 'Security guard services',
  team: 'Security',
  location: 'Baner',
  message: 'Need 4 guards.',
  details: [['Number of guards', '4']] as [string, string][],
  pageUrl: 'https://www.kargarbusinessservices.com/contact-us?service=/security-services-pune',
  pageTitle: 'Contact KARGAR',
  formName: 'contact-us-enquiry',
  ctaPage: '/security-services-pune',
  landingPage: '/security-services-pune',
  referrerHost: 'www.google.com',
  utmSource: 'google',
  utmMedium: 'cpc',
  utmCampaign: 'security-pune',
});

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request('http://localhost/api/enquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${++ip}`, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

/** Records every EmailJS call and answers with the given response. */
function mockEmailJs(reply: () => Response | Promise<Response>) {
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  const fetchImpl = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) as Record<string, unknown> });
    return reply();
  }) as unknown as typeof fetch;
  return { calls, fetchImpl };
}
const ok = () => new Response('OK', { status: 200 });

beforeEach(() => resetAbuseState());

describe('POST /api/enquiry', () => {
  it('sends a valid enquiry to BD@kargar.co.in with server-side credentials', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    const res = await handleEnquiry(post(valid()), ENV, fetchImpl);
    assert.equal(res.status, 200);
    assert.equal(((await res.json()) as { ok: boolean }).ok, true);
    assert.equal(calls.length, 1);
    const { url, body } = calls[0];
    assert.equal(url, 'https://api.emailjs.com/api/v1.0/email/send');
    assert.equal(body.service_id, 'svc_test');
    assert.equal(body.template_id, 'tpl_test');
    assert.equal(body.user_id, 'pub_test');
    assert.equal(body.accessToken, 'priv_test');
    const params = body.template_params as Record<string, string>;
    assert.equal(params.to_email, 'BD@kargar.co.in');
    assert.equal(params.reply_to, 'asha@example.com');
    assert.equal(params.subject, 'New Website Enquiry | Security guard services | Asha Patil | Kargar');
    assert.equal(params.phone, '+91 98765 43210');
    assert.equal(params.manpower, '4');
    assert.equal(params.utm_campaign, 'security-pune');
    assert.match(params.submitted_at, / IST$/);
    for (const part of ['CUSTOMER DETAILS', 'REQUIREMENT DETAILS', 'ENQUIRY SOURCE', 'Asha Patil', 'Baner', 'Need 4 guards.']) {
      assert.ok(params.message.includes(part), part);
    }
  });

  it('uses ADMIN_EMAIL when set', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    await handleEnquiry(post(valid()), { ...ENV, ADMIN_EMAIL: 'BD@kargar.co.in' }, fetchImpl);
    assert.equal((calls[0].body.template_params as Record<string, string>).to_email, 'BD@kargar.co.in');
  });

  it('rejects recipient and credential override attempts', async () => {
    for (const extra of [{ to_email: 'attacker@evil.test' }, { template_id: 'x' }, { accessToken: 'x' }]) {
      const { calls, fetchImpl } = mockEmailJs(ok);
      const res = await handleEnquiry(post({ ...valid(), ...extra }), ENV, fetchImpl);
      assert.equal(res.status, 400);
      assert.equal(calls.length, 0);
    }
  });

  it('rejects empty, invalid and malformed submissions', async () => {
    const cases: unknown[] = [
      {},
      { ...valid(), name: '' },
      { ...valid(), email: 'not-an-email' },
      { ...valid(), phone: '12345' },
      { ...valid(), phone: '5876543210' },
      { ...valid(), service: '' },
      { ...valid(), name: 42 },
      { ...valid(), name: 'Asha\r\nBcc: x@evil.test' },
      { ...valid(), message: 'x'.repeat(5001) },
      'not json',
    ];
    for (const body of cases) {
      const { calls, fetchImpl } = mockEmailJs(ok);
      const res = await handleEnquiry(post(body), ENV, fetchImpl);
      assert.equal(res.status, 400, JSON.stringify(body).slice(0, 60));
      assert.equal(calls.length, 0);
    }
  });

  it('rejects an oversized body before validating it', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    // Valid JSON apart from its size: only the size limit can reject it.
    const res = await handleEnquiry(post(' '.repeat(50_000) + JSON.stringify(valid())), ENV, fetchImpl);
    assert.equal(res.status, 400);
    assert.equal(calls.length, 0);
  });

  it('rejects non-POST methods', async () => {
    const res = await handleEnquiry(new Request('http://localhost/api/enquiry'), ENV, mockEmailJs(ok).fetchImpl);
    assert.equal(res.status, 405);
  });

  it('drops honeypot and too-fast submissions without sending', async () => {
    for (const body of [{ ...valid(), website: 'http://spam.test' }, { ...valid(), startedAt: Date.now() }]) {
      const { calls, fetchImpl } = mockEmailJs(ok);
      const res = await handleEnquiry(post(body), ENV, fetchImpl);
      assert.equal(res.status, 200);
      assert.equal(calls.length, 0);
    }
  });

  it('reports missing configuration as 503 without calling EmailJS', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    const res = await handleEnquiry(post(valid()), { ...ENV, EMAILJS_PRIVATE_KEY: '' }, fetchImpl);
    assert.equal(res.status, 503);
    assert.deepEqual(await res.json(), { ok: false, error: 'unavailable' });
    assert.equal(calls.length, 0);
    const quoted = await handleEnquiry(post(valid()), { ...ENV, EMAILJS_PRIVATE_KEY: '   ' }, mockEmailJs(ok).fetchImpl);
    assert.equal(quoted.status, 503);
  });

  it('reports EmailJS auth/API failures without leaking details', async () => {
    const { fetchImpl } = mockEmailJs(() => new Response('The Private Key is invalid', { status: 403 }));
    const res = await handleEnquiry(post(valid()), ENV, fetchImpl);
    assert.equal(res.status, 502);
    const reply = (await res.json()) as { ok: boolean; error: string; ref: string };
    assert.equal(reply.error, 'unavailable');
    assert.match(reply.ref, /^[0-9a-f]{8}$/);
    assert.ok(!JSON.stringify(reply).includes('Private Key'));
  });

  it('reports network errors and timeouts', async () => {
    const { fetchImpl } = mockEmailJs(() => { throw new DOMException('timed out', 'TimeoutError'); });
    const res = await handleEnquiry(post(valid()), ENV, fetchImpl);
    assert.equal(res.status, 504);
  });

  it('sends a retried submission id only once', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    const body = valid();
    assert.equal((await handleEnquiry(post(body), ENV, fetchImpl)).status, 200);
    assert.equal((await handleEnquiry(post(body), ENV, fetchImpl)).status, 200);
    assert.equal(calls.length, 1);
  });

  it('retries after an EmailJS failure are delivered', async () => {
    let fail = true;
    const { calls, fetchImpl } = mockEmailJs(() => (fail ? new Response('err', { status: 500 }) : ok()));
    const body = valid();
    assert.equal((await handleEnquiry(post(body), ENV, fetchImpl)).status, 502);
    fail = false;
    assert.equal((await handleEnquiry(post(body), ENV, fetchImpl)).status, 200);
    assert.equal(calls.length, 2);
  });

  it('rate-limits one client after 5 enquiries in 10 minutes', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await handleEnquiry(post(valid(), { 'x-forwarded-for': '203.0.113.9' }), ENV, fetchImpl)).status);
    assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
    assert.equal(calls.length, 5);
  });
});

describe('helpers', () => {
  it('normalises Indian and international phone numbers', () => {
    assert.equal(normalisePhone('9876543210'), '+91 98765 43210');
    assert.equal(normalisePhone('+91 98765-43210'), '+91 98765 43210');
    assert.equal(normalisePhone('09876543210'), '+91 98765 43210');
    assert.equal(normalisePhone('+44 20 7946 0958'), '+442079460958');
    assert.equal(normalisePhone('12345'), null);
    assert.equal(normalisePhone('abc'), null);
  });

  it('formats the submission time in IST', () => {
    assert.match(formatIST(new Date('2026-12-17T06:30:00Z')), /17 Dec 2026.*12:00\s?pm IST/i);
  });
});

describe('EmailJS response handling and diagnostics', () => {
  it('accepts a plain-text OK and a JSON success body', async () => {
    for (const reply of [() => new Response('OK', { status: 200 }), () => Response.json({ status: 200, text: 'OK' })]) {
      resetAbuseState();
      assert.equal((await handleEnquiry(post(valid()), ENV, mockEmailJs(reply).fetchImpl)).status, 200);
    }
  });

  it('strips quotes and whitespace from env values before calling EmailJS', async () => {
    const { calls, fetchImpl } = mockEmailJs(ok);
    await handleEnquiry(post(valid()), { ...ENV, VITE_EMAILJS_SERVICE_ID: ' "svc_test"\n', EMAILJS_PRIVATE_KEY: "'priv_test' " }, fetchImpl);
    assert.equal(calls[0]?.body.service_id, 'svc_test');
    assert.equal(calls[0]?.body.accessToken, 'priv_test');
    assert.equal(calls[0]?.body.user_id, 'pub_test');
  });

  it('maps provider rejections to log categories', () => {
    assert.equal(classifyUpstream(403, 'API access in strict mode, but missing or invalid Private Key provided.'), 'EMAIL_AUTH_FAILED');
    assert.equal(classifyUpstream(401, ''), 'EMAIL_AUTH_FAILED');
    assert.equal(classifyUpstream(400, 'The template ID not found.'), 'EMAIL_TEMPLATE_INVALID');
    assert.equal(classifyUpstream(400, 'The Service ID not found.'), 'EMAIL_SERVICE_INVALID');
    assert.equal(classifyUpstream(412, 'Gmail_API: Invalid grant. Please reconnect your Gmail account'), 'EMAIL_SERVICE_INVALID');
    assert.equal(classifyUpstream(429, ''), 'EMAIL_RATE_LIMITED');
    assert.equal(classifyUpstream(402, 'Monthly quota reached'), 'EMAIL_QUOTA_EXCEEDED');
    assert.equal(classifyUpstream(422, 'x'), 'EMAIL_PROVIDER_REJECTED');
    assert.equal(classifyUpstream(500, 'boom'), 'EMAIL_UNKNOWN_ERROR');
  });

  it('logs a category and reference but no customer data, credentials or provider text', async () => {
    const lines: string[] = [];
    const orig = [console.error, console.info, console.warn];
    console.error = console.info = console.warn = (m: unknown) => void lines.push(String(m));
    try {
      const body = valid();
      await handleEnquiry(post(body), ENV, mockEmailJs(() => new Response('Invalid grant for asha@example.com', { status: 412 })).fetchImpl);
      const out = lines.join('\n');
      assert.match(out, /EMAIL_SERVICE_INVALID/);
      assert.match(out, new RegExp(body.submissionId.slice(0, 8)));
      for (const secret of ['priv_test', 'asha@example.com', 'Asha', '98765', 'Need 4 guards', 'Invalid grant']) assert.ok(!out.includes(secret), secret);
    } finally {
      [console.error, console.info, console.warn] = orig;
    }
  });

  it('classifies each provider status as a 502 without leaking text', async () => {
    for (const status of [400, 401, 403, 404, 422, 429, 500, 503]) {
      resetAbuseState();
      const res = await handleEnquiry(post(valid()), ENV, mockEmailJs(() => new Response('secret detail', { status })).fetchImpl);
      assert.equal(res.status, 502, String(status));
      assert.ok(!(await res.text()).includes('secret'));
    }
  });
});
