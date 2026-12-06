export const ANALYTICS_ID = "G-FKRY4F52YP";
export const CONSENT_KEY = "tibbe-analytics-consent-v1";
export type AnalyticsConsent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    "ga-disable-G-FKRY4F52YP"?: boolean;
  }
}

let initialized = false;
let hasConsent = false;

export type ContactEvent = "contact_click" | "contact_draft_created" | "contact_email_open" | "contact_phone_click" | "contact_whatsapp_click" | "generate_lead";
export type ContactSource = "header" | "footer" | "hero" | "founder" | "contact" | "content" | "contact_form";
const publicPages = new Set(["/", "/websites", "/webshops", "/automatisering", "/appdevelopment", "/kennismaken", "/over-tibbe", "/privacy", "/cookies", "/voorwaarden", "/launch", "/en", "/en/automation", "/en/web-development", "/en/app-development", "/en/book-a-call"]);
const contactSources = new Set<ContactSource>(["header", "footer", "hero", "founder", "contact", "content", "contact_form"]);
const measuredSubmissions = new Set<string>();

/** Fixed labels and public page paths only; no form values, link text or query strings. */
export function trackContactEvent(event: ContactEvent, source: ContactSource = "content") {
  if (typeof window === "undefined" || !hasConsent || !initialized) return;
  const path = location.pathname;
  window.gtag?.("event", event, {
    send_to: ANALYTICS_ID,
    contact_source: contactSources.has(source) ? source : "content",
    source_page: publicPages.has(path) ? path : "other",
    site_host: location.hostname,
  });
}

export type BookingEvent = "booking_cta_click" | "booking_widget_loaded" | "booking_completed";
const bookingPositions = new Set(["header", "hero", "approach", "closing", "footer", "planner", "content"]);
const bookingServices = new Set(["automatisering", "webdevelopment", "appdevelopment", "home", "none"]);
let bookingCompleted = false;

/**
 * Booking funnel. Only fixed labels: page path, button position and service context.
 * Never names, email addresses, free text or query strings.
 * booking_completed fires once per page load and only for a confirmed Calendly event.
 */
export function trackBookingEvent(event: BookingEvent, detail: { position?: string; service?: string } = {}) {
  if (typeof window === "undefined" || !hasConsent || !initialized) return;
  if (event === "booking_completed") {
    if (bookingCompleted) return;
    bookingCompleted = true;
  }
  const path = location.pathname;
  window.gtag?.("event", event, {
    send_to: ANALYTICS_ID,
    cta_position: detail.position && bookingPositions.has(detail.position) ? detail.position : "content",
    service_context: detail.service && bookingServices.has(detail.service) ? detail.service : "none",
    source_page: publicPages.has(path) ? path : "other",
    site_host: location.hostname,
  });
}

/** Only call with a successful contact API response. Retries reuse the provider receipt. */
export function trackConfirmedSubmission(result: { success?: unknown; submissionId?: unknown }) {
  if (!hasConsent || !initialized || result.success !== true || typeof result.submissionId !== "string" || !result.submissionId || measuredSubmissions.has(result.submissionId)) return;
  measuredSubmissions.add(result.submissionId);
  trackContactEvent("generate_lead", "contact_form");
}

export function readAnalyticsConsent(): AnalyticsConsent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function clearAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

export function applyAnalyticsConsent(consent: AnalyticsConsent | null) {
  const granted = consent === "granted";
  hasConsent = granted;
  window["ga-disable-G-FKRY4F52YP"] = !granted;
  if (!granted) {
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
    clearAnalyticsCookies();
    return;
  }

  if (initialized) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // gtag expects Arguments objects, as in Google's installation snippet.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", ANALYTICS_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
  document.head.appendChild(script);
}

export function saveAnalyticsConsent(consent: AnalyticsConsent) {
  try { localStorage.setItem(CONSENT_KEY, consent); } catch { /* Apply for this visit. */ }
  applyAnalyticsConsent(consent);
}
