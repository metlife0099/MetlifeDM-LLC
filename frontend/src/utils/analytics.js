import { readConsent } from './consent.js';

export const isAnalyticsDebugMode = () => (
  import.meta.env?.DEV === true || import.meta.env?.VITE_GA_DEBUG_MODE === 'true'
);

/**
 * Sends a GA4 event only when the visitor has explicitly allowed analytics.
 * Returns whether the event was queued so callers can remain side-effect safe.
 */
export const trackEvent = (eventName, parameters = {}) => {
  if (typeof window === 'undefined' || readConsent()?.analytics !== true) return false;
  if (typeof window.gtag !== 'function') return false;

  window.gtag('event', eventName, parameters);
  return true;
};
