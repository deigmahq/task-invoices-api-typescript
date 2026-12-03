/** Settings the service reads when it starts. */

// Listing
export const DEFAULT_PER_PAGE = 25;
export const MAX_PER_PAGE = 100;
// The newest pages are the ones nearly every client asks for, so they are cut straight from the
// head of the listing without looking at the rest of it.
export const HEAD_PAGES = 2;

// Invoice provider (month-end statement uploads)
export const INVOICE_PROVIDER_URL =
  process.env.INVOICE_PROVIDER_URL ?? "https://api.invoice-provider.example/v2";
export const INVOICE_PROVIDER_KEY = "ivp_7e1b3a90c5d";
