// Central config for enquiry leads + conversion tracking.
// Keeping these in one place avoids the URL drifting between forms.

// Make.com webhook that receives website enquiries (same endpoint the contact
// form has always used). Webhooks are write-only, so it is safe in the client.
export const LEADS_WEBHOOK_URL =
  'https://hook.eu2.make.com/nh3pvoagqc4y22cg5240jqwcjzjdrpa8';

// Make.com webhook that receives Trade File Service access applications.
// Write-only webhook, safe to call from the client; never rendered as page text.
export const TRADE_LEADS_WEBHOOK_URL =
  'https://hook.eu2.make.com/mlqcw93jdd50wcruo2st9v9yatxr25l3';

// Make.com webhook that receives "free first trade DPF clean" claims from the
// private /trade-invite/* regional campaign landing pages. Kept separate from
// TRADE_LEADS_WEBHOOK_URL so campaign leads land in their own scenario.
export const TRADE_INVITE_WEBHOOK_URL =
  'https://hook.eu2.make.com/ixmeo8jdjg8oj4at58bnni04gr7xqfdm';

// Services a visitor can select in the quick enquiry form.
// Offered only on forms whose default service is a DPF one (see QuickEnquiryForm): adding
// it to SERVICE_OPTIONS would change the text, and so the sitemap date, of every page
// with an enquiry form, including the 1,456 national town pages.
export const DPF_FITTED_SERVICE = 'DPF Remove, Clean & Refit';

export const SERVICE_OPTIONS = [
  'DPF Cleaning',
  'DPF Diagnostics',
  'AdBlue / SCR Repair',
  'ECU Remapping',
  'Mobile Remapping',
  'Vehicle Diagnostics',
  'Not sure / Other',
] as const;

// GA4 measurement ID (e.g. "G-XXXXXXXXXX"). Supplied via the VITE_GA4_MEASUREMENT_ID
// environment variable so it is never hardcoded. Left blank → GA4 stays off.
export const GA4_MEASUREMENT_ID =
  (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '';

// Microsoft Clarity project ID (Clarity > Settings > Overview), e.g. "abcd1234ef".
// Supplied via VITE_CLARITY_PROJECT_ID; it is public by design (it appears in the
// script URL). Left blank -> Clarity never loads and the banner does not mention it.
export const CLARITY_PROJECT_ID =
  (import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined)?.trim() || '';

// Google Ads (gtag) account already loaded in index.html.
export const GOOGLE_ADS_ID = 'AW-17928380785';

// Conversion labels from Google Ads → Conversions. Leave blank until created;
// when set, the tracking helper will also fire a Google Ads conversion hit.
// Format is just the label part, e.g. "abcDEFghIJ".
export const LEAD_CONVERSION_LABEL = '';
// "Click to call" (Phone call lead): fires when a visitor taps any tel: link.
export const CALL_CONVERSION_LABEL = 'iARjCKf42ZwdEPHC9eRC';
// WhatsApp tap: fires when a visitor taps any wa.me link (GA4 event contact_click,
// method whatsapp). Blank until a "WhatsApp click" conversion is made in Google Ads.
export const WHATSAPP_CONVERSION_LABEL = '';
// Remap booking form submitted: fires when a visitor presses the deposit button
// on /remapping-booking (GA4 event begin_checkout), just before Stripe opens.
// Blank until a "Remap booking" conversion is made in Google Ads.
export const BOOKING_CONVERSION_LABEL = '';
