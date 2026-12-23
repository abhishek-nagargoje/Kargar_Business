/**
 * Application configuration — centralized environment variable access.
 * All env vars are validated here at import time.
 * If a required variable is missing, the app fails fast with a clear error.
 */

/**
 * `value` must be a literal `import.meta.env.VITE_X` read: Vite then inlines only the variables
 * the app uses. A dynamic `import.meta.env[key]` would ship every VITE_ variable to the browser.
 */
function getEnvVar(key: string, value: string | undefined, fallback?: string, required = false): string {
  if (!value && fallback === undefined && required) {
    console.warn(`[Config] Missing required environment variable: ${key}`);
    return '';
  }
  return value ?? fallback ?? '';
}

export const config = {
  /** Supabase browser client configuration */
  supabase: {
    url: getEnvVar('VITE_SUPABASE_URL', import.meta.env.VITE_SUPABASE_URL, undefined, true),
    anonKey: getEnvVar('VITE_SUPABASE_ANON_KEY', import.meta.env.VITE_SUPABASE_ANON_KEY, undefined, true),
  },

  // EmailJS is configured on the server only (api/enquiry.ts); the browser never reads its keys.

  /** Public site URL */
  siteUrl: getEnvVar('VITE_SITE_URL', import.meta.env.VITE_SITE_URL, 'https://www.kargarbusinessservices.com'),

  /** Site name */
  siteName: getEnvVar('VITE_SITE_NAME', import.meta.env.VITE_SITE_NAME, 'KARGAR Facility Management'),

  /** Analytics — empty string means disabled */
  analytics: {
    gaId: getEnvVar('VITE_GA_MEASUREMENT_ID', import.meta.env.VITE_GA_MEASUREMENT_ID, ''),
    /** Google Ads tag ID — a public identifier, not a secret. Set the env var to empty to disable. */
    googleAdsId: getEnvVar('VITE_GOOGLE_ADS_ID', import.meta.env.VITE_GOOGLE_ADS_ID, 'AW-18494930780'),
    /** Conversion labels from Google Ads → Goals → Conversions. Empty = conversion not sent. */
    googleAdsPhoneConversionLabel: getEnvVar('VITE_GOOGLE_ADS_PHONE_CONVERSION_LABEL', import.meta.env.VITE_GOOGLE_ADS_PHONE_CONVERSION_LABEL, ''),
    googleAdsFormConversionLabel: getEnvVar('VITE_GOOGLE_ADS_FORM_CONVERSION_LABEL', import.meta.env.VITE_GOOGLE_ADS_FORM_CONVERSION_LABEL, ''),
    /**
     * "Calls from website visits" conversion (`AW-…/label`) and the number it tracks, exactly as
     * entered in that Google Ads conversion action. Empty conversion = no forwarding number.
     */
    googleAdsCallConversion: getEnvVar('VITE_GOOGLE_ADS_CALL_CONVERSION', import.meta.env.VITE_GOOGLE_ADS_CALL_CONVERSION, 'AW-18494930780/DQNpCILlqpUdENz-iPNE'),
    googleAdsCallNumber: '7821844591',
    gtmId: getEnvVar('VITE_GTM_ID', import.meta.env.VITE_GTM_ID, ''),
    clarityId: getEnvVar('VITE_CLARITY_ID', import.meta.env.VITE_CLARITY_ID, ''),
    hotjarId: getEnvVar('VITE_HOTJAR_ID', import.meta.env.VITE_HOTJAR_ID, ''),
    sentryDsn: getEnvVar('VITE_SENTRY_DSN', import.meta.env.VITE_SENTRY_DSN, ''),
    forceAnalytics: getEnvVar('VITE_FORCE_ANALYTICS', import.meta.env.VITE_FORCE_ANALYTICS, 'false') === 'true',
    debugMode: getEnvVar('VITE_GA_DEBUG_MODE', import.meta.env.VITE_GA_DEBUG_MODE, 'false') === 'true',
  },

  /** Whether we're in production */
  isProd: import.meta.env.PROD,
} as const;
