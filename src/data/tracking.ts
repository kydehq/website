// Google Ads conversion measurement with consent (D-079, Joerg 15.12.2026).
//
// While GOOGLE_TAG_ID is empty there is no banner and no Google tag: the site
// stays cookieless, as before. Fill in the IDs from the Google Ads account
// (Tools → Conversions → the event → Tag setup → "Install the tag yourself").
// A local preview can set PUBLIC_GOOGLE_TAG_ID instead of editing this file.
//
// The Google tag loads only after "Accept" (consent mode v2, everything
// denied by default). Kyde's own choice is kept in localStorage under
// "kyde_consent"; that storage is strictly necessary to remember the choice.
// Google Ads account of Kyde (sea agent t43, KYDE-564). We load gtag.js with
// this ID directly, not the GTM container GTM-MR84MB9S: legal (t3m) asks for
// gtag.js only, and a container could load tags nobody reviewed.
export const GOOGLE_TAG_ID: string = import.meta.env.PUBLIC_GOOGLE_TAG_ID ?? 'AW-18612686241';

/** Umami event names, the same as the Google conversion names (sea) */
export const EVENT_NAMES = { start: 'start_free_click', copy: 'skill_md_copy', contact: 'contact_submit' };

/** send_to values per conversion, "AW-…/label". Empty = not sent. */
export const CONVERSIONS = {
  /** a click on "Demo" or "Start the 14-day demo" */
  start: 'AW-18612686241/4UlwCKrthM0dEKGbnKtF',
  /** copying the skill.md line */
  copy: 'AW-18612686241/NGAVCK3thM0dEKGbnKtF',
  /** a contact mail (mailto link or a "Contact sales" button) */
  contact: 'AW-18612686241/CDV_CLDthM0dEKGbnKtF',
};

/** Raise when the banner text or the categories change: everyone is asked again. */
export const CONSENT_VERSION = 1;
