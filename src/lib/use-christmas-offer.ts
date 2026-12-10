import { useEffect, useState } from 'react';
import { CHRISTMAS_OFFER_ENDS_MS, isChristmasOfferLive } from '../config/christmas-offer';

// The moment this bundle was built (vite.config.ts `define`).
const BUILD_TIME_MS: number = __BUILD_TIME_MS__;

/**
 * Inline script for a prerendered block that only shows during the offer. Put it
 * in a <script> as the block's last child: it hides the block before React loads
 * when the page HTML is older than the end of the offer (the site only rebuilds
 * weekly), so an ended offer never flashes up. The block must not carry a display
 * class (flex, grid), which would defeat the `hidden` attribute.
 */
export const HIDE_WHEN_OFFER_OVER = `if(Date.now()>=${CHRISTMAS_OFFER_ENDS_MS})document.currentScript.parentElement.hidden=true`;

// False while the prerendered HTML is being hydrated, true once any effect has run.
let hydrated = false;

/**
 * Is the Christmas offer running? For anything shown in prerendered pages.
 *
 * The first render has to match the HTML made at build time, so it answers as
 * of the build. Straight after hydration the visitor's own clock takes over,
 * because the HTML can be days older than the visit (the site rebuilds weekly),
 * and a timer switches it off at the end if the page is still open.
 */
export function useChristmasOfferLive(): boolean {
  const [live, setLive] = useState(() => isChristmasOfferLive(hydrated ? Date.now() : BUILD_TIME_MS));

  useEffect(() => {
    hydrated = true;
    const check = () => setLive(isChristmasOfferLive());
    check();
    const msLeft = CHRISTMAS_OFFER_ENDS_MS - Date.now();
    // setTimeout holds at most about 24.8 days.
    if (msLeft <= 0 || msLeft > 2_000_000_000) return;
    const timer = window.setTimeout(check, msLeft);
    return () => window.clearTimeout(timer);
  }, []);

  return live;
}
