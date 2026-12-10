import { Link } from 'react-router-dom';
import { ArrowRight, Gift } from 'lucide-react';
import { CHRISTMAS_OFFER } from '../config/christmas-offer';
import { HIDE_WHEN_OFFER_OVER, useChristmasOfferLive } from '../lib/use-christmas-offer';
import { trackEvent } from '../lib/tracking';

interface Props {
  /** Where the strip sits, for the GA4 `select_promotion` event. */
  slot: 'home' | 'ecu_remapping';
  /** Spacing only: a display class here would defeat the `hidden` attribute. */
  className?: string;
}

/**
 * One-line link to the Christmas Stage 1 offer page. Shows only while the offer
 * runs (src/config/christmas-offer.ts) and needs no clean-up afterwards.
 *
 * data-lastmod-skip: a temporary promotion is not a change to the page it sits
 * on, so it must not move that page's sitemap date (scripts/prerender.mjs).
 */
export default function ChristmasOfferStrip({ slot, className = '' }: Props) {
  const live = useChristmasOfferLive();
  if (!live) return null;

  return (
    <div data-lastmod-skip="true" className={className}>
      <Link
        to={CHRISTMAS_OFFER.path}
        onClick={() => trackEvent('select_promotion', {
          promotion_id: CHRISTMAS_OFFER.id,
          promotion_name: 'Christmas Stage 1 remap offer',
          creative_slot: slot,
        })}
        className="group flex items-center gap-3 rounded-2xl border border-[#FF7A00]/40 bg-[#1A1D22]/90 px-4 py-3 transition-colors hover:border-[#FF7A00] hover:bg-[#1A1D22]"
      >
        <Gift size={20} className="shrink-0 text-[#FF7A00]" aria-hidden="true" />
        <span className="flex-1 text-sm leading-snug text-white/80 sm:text-base">
          <span className="font-bold text-white">Christmas offer:</span> Stage 1 remap £{CHRISTMAS_OFFER.workshopPrice} at
          our Totnes workshop, normally £{CHRISTMAS_OFFER.normalWorkshopPrice}.{' '}
          <span className="font-bold text-[#FF7A00]">Ends {CHRISTMAS_OFFER.endsDisplay}.</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#FF7A00]">
          See offer
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
      <script dangerouslySetInnerHTML={{ __html: HIDE_WHEN_OFFER_OVER }} />
    </div>
  );
}
