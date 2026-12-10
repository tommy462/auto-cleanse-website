// Christmas 2026 Stage 1 remap offer (Google Ads landing page /christmas-remap-offer).
//
// Everything about the offer lives here, so it is one file to change:
// - To switch it off early, set `enabled: false` and push. The page then sends
//   visitors to `redirectTo`, drops out of the sitemap, and the booking form
//   goes back to normal prices.
// - It also switches itself off at `endsAt` with no deploy: the page's own
//   head script redirects from that moment, and the booking form and
//   /api/create-checkout stop applying the offer price. The next build after
//   that (the Monday blog rebuild) leaves the page out of the sitemap.
// - The offer strip on the home page and /ecu-remapping (ChristmasOfferStrip.tsx) and the
//   "Use the Christmas price" notice on the booking form follow the same switch and end
//   time (src/lib/use-christmas-offer.ts), so they vanish by themselves too.
// - After the campaign, add a 301 from `path` to `redirectTo` in vercel.json.
// '.js' because /api/create-checkout imports this file too (Node ESM needs the extension).
import { BASE_PRICES } from './booking.js';

export const CHRISTMAS_OFFER = {
  enabled: true,
  id: 'christmas-2026',
  path: '/christmas-remap-offer',
  /** The booking form applies the offer when opened with ?offer=<bookingParam>. */
  bookingParam: 'christmas',
  /** First moment the offer is over: midnight at the end of 23 December, UK time (GMT in December). */
  endsAt: '2026-12-24T00:00:00Z',
  endsDisplay: '23 December',
  endsShort: '23 Dec',
  /** Where visitors go once the offer has ended. */
  redirectTo: '/ecu-remapping',
  workshopPrice: 200,
  mobilePrice: 220,
  normalWorkshopPrice: BASE_PRICES['stage-1'].workshop,
  normalMobilePrice: BASE_PRICES['stage-1'].mobile,
  /** Road miles from the Totnes workshop that the mobile offer price covers. */
  mobileRadiusMiles: 20,
} as const;

export const CHRISTMAS_OFFER_ENDS_MS = Date.parse(CHRISTMAS_OFFER.endsAt);

export const CHRISTMAS_BOOKING_URL = `/remapping-booking?offer=${CHRISTMAS_OFFER.bookingParam}`;

/** Is the offer running at `now`? */
export function isChristmasOfferLive(now: number = Date.now()): boolean {
  return CHRISTMAS_OFFER.enabled && now < CHRISTMAS_OFFER_ENDS_MS;
}
