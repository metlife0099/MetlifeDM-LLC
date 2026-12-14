// Direct imports outside Vite (for example editor tooling) retain the browser
// implementation. Vite replaces this module with sanitizeHtml.server.js only
// for the Node SSR bundle.
export { sanitizeRichText } from './sanitizeHtml.browser.js';
