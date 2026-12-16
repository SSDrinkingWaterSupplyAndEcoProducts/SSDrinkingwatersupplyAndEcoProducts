const STORAGE_KEY = 'ss_marketing_events_v1';

const DEFAULT_COUNTS = {
  whatsapp_click: 0,
  phone_click: 0,
  enquiry_submit: 0,
  catalogue_request: 0,
  lastUpdated: null,
};

/**
 * Push conversion events to window.dataLayer (GA4 / GTM) and record local browser counts
 * for the internal Marketing Dashboard. Never stores personal customer data.
 */
export function trackMarketingEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const current = raw ? { ...DEFAULT_COUNTS, ...JSON.parse(raw) } : { ...DEFAULT_COUNTS };
    if (Object.prototype.hasOwnProperty.call(current, eventName)) {
      current[eventName] += 1;
    }
    current.lastUpdated = new Date().toISOString();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function getLocalMarketingEvents() {
  if (typeof window === 'undefined') return { ...DEFAULT_COUNTS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_COUNTS, ...JSON.parse(raw) } : { ...DEFAULT_COUNTS };
  } catch {
    return { ...DEFAULT_COUNTS };
  }
}
