// Single source of truth for the Auto-Cleanse business entity used across all
// JSON-LD schema. Keeping one canonical NAP + a stable @id lets search engines
// and AI answer engines consolidate every page onto one business entity.
//
// Canonical brand: "Auto-Cleanse" (matches the domain/email). "AutoCleanse" and
// "Auto Cleanse" are accepted alternates (alternateName).

export const BUSINESS_ID = 'https://www.auto-cleanse.co.uk/#business';

export const BUSINESS = {
  name: 'Auto-Cleanse',
  alternateName: ['AutoCleanse', 'Auto Cleanse'],
  telephone: '+447823649190', // E.164 for schema / tel: hrefs
  phoneDisplay: '07823 649190',
  email: 'info@auto-cleanse.co.uk',
  url: 'https://www.auto-cleanse.co.uk',
  logo: 'https://www.auto-cleanse.co.uk/autocleanse-text-logo.png',
  image: 'https://www.auto-cleanse.co.uk/og-image.jpg',
  streetAddress: 'The Old Barn Industrial Estate, Webbers Yard Estate, Dartington',
  addressLocality: 'Totnes',
  addressRegion: 'Devon',
  postalCode: 'TQ9 6JY',
  addressCountry: 'GB',
  latitude: '50.4448',
  longitude: '-3.7114',
  priceRange: '££',
  // Official profiles. The address above matches Google Business Profile word for
  // word (Tom, 11 Dec 2026); keep every listing the same. LinkedIn is the owner's
  // personal profile until the company page exists, then swap it in here.
  sameAs: [
    'https://www.facebook.com/autocleansedpf',
    'https://www.instagram.com/auto_cleansedpf/',
    'https://www.youtube.com/@Auto-Cleanse',
    'https://www.tiktok.com/@auto_cleanse',
    'https://www.linkedin.com/in/alex-rabone-102786158/',
  ] as string[],
};

// The legal entity behind the brand, as registered at Companies House. The
// trading disclosure rules require these on the website (footer + legal pages).
// The registered office is not the workshop; customers never go there.
export const COMPANY = {
  legalName: 'Auto Cleanse Services Ltd',
  companyNumber: '13213320',
  registeredIn: 'England and Wales',
  registeredOffice: '14 & 15 Southernhay West, Exeter, England, EX1 1PL',
  vatRegistered: false,
};

// Workshop (trading) address in one line, for legal pages and emails.
export const WORKSHOP_ADDRESS_LINE = `${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion}, ${BUSINESS.postalCode}`;

export const OPENING_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
];

// Reference the business entity by @id (e.g. as a Service provider) without
// redefining the whole thing.
export const businessRef = { '@id': BUSINESS_ID };

// LocalBusiness/AutomotiveService node WITHOUT @context - for nesting (provider,
// @graph, arrays). Pass per-page extras (description, serviceType, areaServed…).
export function localBusinessNode(overrides: Record<string, unknown> = {}) {
  return {
    '@type': ['AutomotiveService', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    legalName: COMPANY.legalName,
    alternateName: BUSINESS.alternateName,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    url: BUSINESS.url,
    logo: BUSINESS.logo,
    image: BUSINESS.image,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.latitude, longitude: BUSINESS.longitude },
    openingHoursSpecification: OPENING_HOURS,
    priceRange: BUSINESS.priceRange,
    sameAs: BUSINESS.sameAs,
    ...overrides,
  };
}

// Top-level standalone LocalBusiness schema (with @context) for a single
// <script type="application/ld+json"> block.
export function localBusinessSchema(overrides: Record<string, unknown> = {}) {
  return { '@context': 'https://schema.org', ...localBusinessNode(overrides) };
}

// Service schema for a national town page: the town as the area served,
// matching the visible "<town> is an area we cover" line.
export function townServiceSchema(serviceType: string, town: string, within: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType,
    provider: localBusinessNode(),
    areaServed: {
      '@type': 'Place',
      name: town,
      containedInPlace: { '@type': 'AdministrativeArea', name: within },
    },
  };
}
