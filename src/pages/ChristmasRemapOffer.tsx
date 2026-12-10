import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, ArrowRight, Gauge, Zap, Clock, Check, MessageCircle, Gift, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import FaqSection, { type Faq } from '../components/FaqSection';
import Reviews from '../components/Reviews';
import { getReviews } from '../data/reviews';
import { BUSINESS, businessRef, localBusinessNode } from '../data/business';
import { BOOKING_CONFIG } from '../config/booking';
import {
  CHRISTMAS_OFFER as OFFER,
  CHRISTMAS_OFFER_ENDS_MS,
  CHRISTMAS_BOOKING_URL,
  isChristmasOfferLive,
} from '../config/christmas-offer';

// Google Ads landing page for the Christmas 2026 Stage 1 offer. Not in the
// main nav. All offer facts (prices, end date, switch-off) come from
// src/config/christmas-offer.ts.

const PAGE_URL = `${BUSINESS.url}${OFFER.path}`;
const ENDS = `Ends ${OFFER.endsDisplay}`;
const SAVING = OFFER.normalWorkshopPrice - OFFER.workshopPrice;
const WHATSAPP_HREF = `https://wa.me/447823649190?text=${encodeURIComponent(
  "Hi Auto-Cleanse, I'd like the Christmas Stage 1 remap offer. Reg: ",
)}`;

// Customer remap reviews, verbatim from Google (src/data/reviews.ts).
const REVIEW_IDS = ['jamie-webb', 'wayne', 'egyptian-jeweller'];

const BENEFITS = [
  {
    icon: <Gauge size={22} />,
    t: 'More power and torque',
    d: 'A Stage 1 remap changes the engine software only. No parts are fitted.',
  },
  {
    icon: <Zap size={22} />,
    t: 'Smoother, more responsive drive',
    d: 'Sharper throttle response and a smoother pull through the gears.',
  },
  {
    icon: <Clock size={22} />,
    t: 'Done while you wait in Totnes',
    d: 'Usually 1 to 2 hours at our workshop, checks before and after included.',
  },
];

const STEPS = [
  { n: '1', t: 'Book online', d: `Pick a day and time and pay the ${BOOKING_CONFIG.depositAmountDisplay} deposit to hold it.` },
  { n: '2', t: 'Bring your car to Totnes', d: 'We run a health check first, back up your original file, then apply the remap matched to your vehicle.' },
  { n: '3', t: 'Drive away remapped', d: 'We scan it again afterwards. You pay the balance on the day.' },
];

const FAQS: Faq[] = [
  {
    q: 'Is my car suitable?',
    a: 'Most diesel and turbo petrol cars and vans can be remapped. Every remap starts with a diagnostic health check, and we only go ahead on a healthy engine. If the check finds a fault, such as a DPF, EGR or AdBlue problem, we tell you and quote to fix it first, and the remap waits until it is sorted. Not sure? Call or WhatsApp 07823 649190 with your registration and we will tell you before you book.',
  },
  {
    q: 'How long does it take?',
    a: 'Usually 1 to 2 hours at our Totnes workshop, including the health check before and the scan afterwards, so most customers wait. A few ECUs have to come out of the vehicle to be programmed, which takes longer, and we will tell you when you book.',
  },
  {
    q: `What happens after ${OFFER.endsDisplay}?`,
    a: `The offer ends at midnight on ${OFFER.endsDisplay}. To get the £${OFFER.workshopPrice} price, book online and pay your ${BOOKING_CONFIG.depositAmountDisplay} deposit by then. After that, a Stage 1 remap goes back to £${OFFER.normalWorkshopPrice} at our workshop and £${OFFER.normalMobilePrice} mobile.`,
  },
];

const validThrough = new Date(CHRISTMAS_OFFER_ENDS_MS - 1000).toISOString();

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    localBusinessNode(),
    {
      '@type': 'Service',
      name: 'Stage 1 ECU Remap - Christmas Offer',
      serviceType: 'ECU Remapping',
      provider: businessRef,
      areaServed: { '@type': 'AdministrativeArea', name: 'Devon' },
      url: PAGE_URL,
      description: `Stage 1 ECU remap for £${OFFER.workshopPrice} at our Totnes workshop (normally £${OFFER.normalWorkshopPrice}), or £${OFFER.mobilePrice} mobile within ${OFFER.mobileRadiusMiles} miles of Totnes. Health check before and after included. Offer ends ${OFFER.endsDisplay} 2026.`,
      offers: [
        {
          '@type': 'Offer',
          name: 'Stage 1 remap at our Totnes workshop',
          price: OFFER.workshopPrice.toFixed(2),
          priceCurrency: 'GBP',
          validThrough,
          availability: 'https://schema.org/InStock',
          url: PAGE_URL,
          availableAtOrFrom: businessRef,
        },
        {
          '@type': 'Offer',
          name: `Mobile Stage 1 remap within ${OFFER.mobileRadiusMiles} miles of Totnes`,
          price: OFFER.mobilePrice.toFixed(2),
          priceCurrency: 'GBP',
          validThrough,
          availability: 'https://schema.org/InStock',
          url: PAGE_URL,
        },
      ],
    },
  ],
};

// Runs in <head> before the page paints, so a copy of this page served after the
// offer ends (cached, or not yet rebuilt) sends the visitor on at once, keeping
// any ?gclid / utm parameters.
const EXPIRY_REDIRECT = `if(Date.now()>=${CHRISTMAS_OFFER_ENDS_MS})location.replace(${JSON.stringify(OFFER.redirectTo)}+location.search+location.hash)`;

function BookButton({ className = '' }: { className?: string }) {
  return (
    <Link
      to={CHRISTMAS_BOOKING_URL}
      className={`btn-shine px-7 py-4 rounded-xl font-bold text-white inline-flex items-center justify-center gap-2 ${className}`}
    >
      Book Online <ArrowRight size={18} />
    </Link>
  );
}

function CallButton() {
  return (
    <a
      href="tel:07823649190"
      className="px-7 py-4 rounded-xl font-bold text-white border border-white/15 hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-2"
    >
      <Phone size={18} className="text-[#FF7A00]" /> Call 07823 649190
    </a>
  );
}

function EndsNote({ center = false }: { center?: boolean }) {
  return (
    <p className={`text-white/50 text-sm mt-3 font-semibold ${center ? 'text-center' : ''}`}>
      <span className="text-[#FF7A00]">{ENDS}.</span> {BOOKING_CONFIG.depositAmountDisplay} deposit online, balance on the day.
    </p>
  );
}

/** Shown if the offer has been switched off (enabled: false) or a build runs after it ended. */
function OfferEnded() {
  return (
    <div className="pt-32 pb-24 bg-[#0A0A0A] min-h-screen">
      <SEO
        title="Christmas Remap Offer Ended | Auto-Cleanse"
        description="Our Christmas Stage 1 remap offer has ended. See ECU remapping at Auto-Cleanse, Totnes."
        path={OFFER.path}
        noindex
      />
      <Helmet>
        <meta httpEquiv="refresh" content={`0; url=${OFFER.redirectTo}`} />
      </Helmet>
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h1 className="text-3xl font-black text-white mb-4">This Christmas offer has ended</h1>
        <p className="text-white/55 mb-8">
          A Stage 1 remap is £{OFFER.normalWorkshopPrice} at our Totnes workshop or £{OFFER.normalMobilePrice} mobile.
        </p>
        <Link to={OFFER.redirectTo} className="btn-shine px-7 py-4 rounded-xl font-bold text-white inline-flex items-center gap-2">
          ECU remapping <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

export default function ChristmasRemapOffer() {
  const live = isChristmasOfferLive();

  // Covers in-app navigation to this page after the end date (the head script
  // handles a fresh page load).
  useEffect(() => {
    if (!isChristmasOfferLive()) {
      window.location.replace(OFFER.redirectTo + window.location.search);
    }
  }, []);

  if (!live) return <OfferEnded />;

  return (
    <div className="pt-32 pb-24 bg-[#0A0A0A] min-h-screen relative overflow-hidden">
      <SEO
        title={`Stage 1 Remap £${OFFER.workshopPrice} | Christmas Offer | Auto-Cleanse Totnes`}
        description={`Christmas offer: Stage 1 ECU remap £${OFFER.workshopPrice} at our Totnes workshop (normally £${OFFER.normalWorkshopPrice}), or £${OFFER.mobilePrice} mobile within ${OFFER.mobileRadiusMiles} miles. Health check included. Book online. ${ENDS}.`}
        path={OFFER.path}
      />
      <Helmet>
        <script>{EXPIRY_REDIRECT}</script>
      </Helmet>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-[#FF7A00]/5 blur-[150px] rounded-[100%] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ name: 'ECU Remapping', path: '/ecu-remapping' }, { name: 'Christmas Offer' }]} />

        {/* 1. Hero */}
        <header className="mb-12">
          <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF7A00]/10 border border-[#FF7A00]/30 text-[#FF7A00] text-xs font-bold uppercase tracking-widest mb-5">
            <Gift size={14} /> Christmas offer · {ENDS}
          </p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.05] mb-6">
            <span className="text-white">Stage 1 Remap </span>
            <span className="text-[#FF7A00]">£{OFFER.workshopPrice}</span>{' '}
            <span className="text-white">- Christmas Offer</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-3xl leading-relaxed font-medium">
            Normally £{OFFER.normalWorkshopPrice}. Save £{SAVING} when you bring your car to us in Totnes. {ENDS}.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
            <BookButton />
            <CallButton />
          </div>
          <EndsNote />
        </header>

        <div className="space-y-8">
          {/* 2. Benefits */}
          <section aria-label="Why remap" className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BENEFITS.map((b) => (
              <div key={b.t} className="flex md:flex-col items-start gap-4 p-5 md:p-6 rounded-2xl bg-[#1A1D22] border border-white/5">
                <div className="w-11 h-11 rounded-xl bg-[#FF7A00]/10 border border-[#FF7A00]/30 flex items-center justify-center shrink-0 text-[#FF7A00]">
                  {b.icon}
                </div>
                <div>
                  <h2 className="text-white font-bold text-base leading-snug">{b.t}</h2>
                  <p className="text-white/50 text-sm leading-relaxed mt-1">{b.d}</p>
                </div>
              </div>
            ))}
          </section>

          {/* 3. Price box */}
          <section className="relative p-6 md:p-10 rounded-[2rem] bg-[#1A1D22] border border-white/5 shadow-xl shadow-black">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-6">Christmas prices</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <div className="md:col-span-2 relative rounded-2xl border-2 border-[#FF7A00] bg-[#FF7A00]/[0.07] p-6 md:p-8">
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-[#FF7A00] text-black text-[11px] font-black uppercase tracking-widest">
                  Best price
                </span>
                <p className="text-white font-bold text-lg">At our workshop</p>
                <p className="flex items-baseline gap-3 mt-2">
                  <span className="text-6xl md:text-7xl font-black text-white tracking-tighter">£{OFFER.workshopPrice}</span>
                  <span className="text-white/40 text-lg line-through" aria-label={`was £${OFFER.normalWorkshopPrice}`}>£{OFFER.normalWorkshopPrice}</span>
                </p>
                <p className="text-[#FF7A00] font-bold mt-1">Save £{SAVING}</p>
                <ul className="mt-5 space-y-2">
                  {[
                    'Stage 1 remap at our Totnes workshop',
                    'Diagnostic health check before and after',
                    'Your original file backed up',
                    'Usually done while you wait',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-white/75 text-sm">
                      <Check size={17} className="text-[#FF7A00] shrink-0 mt-0.5" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5 md:p-6 flex flex-col">
                <p className="text-white/80 font-bold text-sm inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-[#FF7A00]" /> Mobile, within {OFFER.mobileRadiusMiles} miles
                </p>
                <p className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl font-black text-white">£{OFFER.mobilePrice}</span>
                  <span className="text-white/35 text-sm line-through" aria-label={`was £${OFFER.normalMobilePrice}`}>£{OFFER.normalMobilePrice}</span>
                </p>
                <p className="text-white/50 text-sm leading-relaxed mt-2">
                  We come to your home or work within {OFFER.mobileRadiusMiles} miles of Totnes. Same checks included.
                </p>
              </div>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mt-5">
              Weekday prices. Weekend appointments add £{BOOKING_CONFIG.weekendSurchargePounds}, and add-ons are extra.
              Stage 1 only. Book and pay the deposit by {OFFER.endsDisplay} 2026.{' '}
              <Link to="/terms" className="underline underline-offset-2 hover:text-white/70">Booking terms</Link> apply.
            </p>
            <div className="mt-6">
              <BookButton className="w-full sm:w-auto" />
              <EndsNote />
            </div>
          </section>

          {/* 4. How it works */}
          <section className="relative p-6 md:p-10 rounded-[2rem] bg-[#1A1D22] border border-white/5 shadow-xl shadow-black">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-6">How it works</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((step) => (
                <li key={step.n} className="flex md:flex-col items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF7A00]/10 border border-[#FF7A00]/30 flex items-center justify-center shrink-0 text-[#FF7A00] font-black">
                    {step.n}
                  </div>
                  <div>
                    <p className="text-white font-bold text-base">{step.t}</p>
                    <p className="text-white/55 text-sm leading-relaxed mt-0.5">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 5. Google reviews */}
          <section>
            <Reviews
              reviews={getReviews(REVIEW_IDS)}
              heading={<><span className="text-white">What remap customers </span><span className="text-[#FF7A00]">say</span></>}
              intro="Genuine Google reviews from Auto-Cleanse remap customers."
              columns={3}
              showGoogleCta
              showCallCta={false}
            />
          </section>

          {/* 6. FAQ */}
          <section>
            <FaqSection faqs={FAQS} />
          </section>

          {/* 7. Final CTA */}
          <section className="text-center rounded-[2.5rem] bg-[#1A1D22] border border-white/5 p-8 md:p-14 shadow-2xl shadow-black">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-4 tracking-tight">
              Stage 1 for <span className="text-[#FF7A00]">£{OFFER.workshopPrice}</span> before Christmas
            </h2>
            <p className="text-white/55 text-base md:text-lg mb-8 max-w-2xl mx-auto">
              Book online, call, or send us your registration on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <BookButton />
              <CallButton />
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-xl font-bold text-white border border-white/15 hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-2"
                aria-label="WhatsApp Auto-Cleanse on 07823 649190"
              >
                <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp 07823 649190
              </a>
            </div>
            <EndsNote center />
          </section>
        </div>
      </div>
    </div>
  );
}
