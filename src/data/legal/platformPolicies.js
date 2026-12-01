export const PROMOTIONS_REFERRALS_DOC = {
  slug: 'promotions-referrals',
  title: 'Promotions, Discounts & Referral Program Terms',
  shortTitle: 'Promotions & Referrals',
  category: 'Platform Policies',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Rules governing Executive Rewards loyalty perks, promo codes, fare discounts, Captain incentives, and anti-abuse enforcement.',
  sections: [
    {
      id: 'promo-eligibility',
      heading: '1. Promo Codes & Executive Rewards Eligibility',
      paragraphs: [
        'Victoria Rides periodically offers ride discounts, promotional wallet credits, Captain bonus incentives, and Executive Rewards loyalty benefits. Promotions apply only to eligible accounts, cities, and vehicle categories specified in each campaign.',
      ],
    },
    {
      id: 'redemption-rules',
      heading: '2. Redemption, Expiration & Non-Transferability',
      bullets: [
        'Promotional codes must be applied prior to trip confirmation and cannot be applied retroactively to completed rides.',
        'Promo credits carry no cash redemption value, cannot be withdrawn via Nigerian bank payout, and expire strictly on their published end date.',
        'Only one promotional discount applies per ride unless expressly stated otherwise.',
      ],
    },
    {
      id: 'referrals-anti-abuse',
      heading: '3. Referrals & Fraud Prevention',
      paragraphs: [
        'Referral bonuses are rewarded only when a genuinely new, unique Rider or Captain completes qualifying verified activity using their own device and phone number. Creating duplicate accounts, manipulating GPS coordinates, or coordinating circular self-rides voids all rewards and may result in permanent suspension.',
      ],
    },
  ],
};

export const COOKIE_POLICY_DOC = {
  slug: 'cookie-policy',
  title: 'Cookie & Tracking Policy',
  shortTitle: 'Cookie Policy',
  category: 'Platform Policies',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'How the Victoria Rides Web Portal and mobile apps use essential browser storage, Flutter secure tokens, offline Gazetteer caches, and crash diagnostics.',
  sections: [
    {
      id: 'what-we-use',
      heading: '1. Technologies Covered by This Policy',
      paragraphs: [
        'While our mobile apps do not use traditional advertising web cookies, both the Victoria Rides website (`victoriatravels.com.ng`) and Flutter applications use essential local storage mechanisms to keep sessions secure, remember user preferences, and operate offline-first street search.',
      ],
    },
    {
      id: 'categories',
      heading: '2. Storage & Diagnostic Categories',
      bullets: [
        'Strictly Necessary Auth & Session Storage: Inside our Flutter apps, encrypted JWT access/refresh tokens (`flutter_secure_storage`) and navigation preferences (`shared_preferences`, onboarding status, first-time guide state) maintain signed-in security.',
        'Gazetteer & Performance Caching: Both apps cache the versioned Benue Gazetteer JSON snapshot locally (`path_provider`) using HTTP ETag validation (`304 Not Modified`) so Makurdi/Benue address autocomplete works rapidly offline.',
        'Web Portal Storage & Support Requests: On the web portal, minimal browser storage may hold accessibility states and WebView embed query flags (`?embed=true`).',
        'Crash & Reliability Diagnostics: Uncaught errors capture sanitized breadcrumbs (route transitions and HTTP status codes without auth headers or passwords) to diagnose stability issues via `/api/v1/crash-reports`.',
      ],
    },
    {
      id: 'managing-preferences',
      heading: '3. Managing Cookies & Local App Data',
      paragraphs: [
        'You can clear browser storage at any time via your browser settings or clear mobile app cache via Android/iOS Settings. Logging out (`POST /api/v1/auth/logout`) or deleting your account permanently revokes and wipes persisted session credentials.',
      ],
    },
  ],
};

export const INTELLECTUAL_PROPERTY_DOC = {
  slug: 'intellectual-property',
  title: 'Intellectual Property & Copyright Policy',
  shortTitle: 'Intellectual Property',
  category: 'Platform Policies',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Ownership of the Victoria Rides, VT Rides, and Victoria Shield™ trademarks, software code, curated Benue Gazetteer datasets, and DMCA/takedown notice procedures.',
  sections: [
    {
      id: 'ownership',
      heading: '1. Platform Trademarks & Proprietary Assets',
      paragraphs: [
        'All right, title, and interest in the "Victoria Rides", "VT Rides", "Victoria Rides Driver", and "Victoria Shield™" names, logos (`t-logo.png`), visual interfaces, Flutter mobile software, backend pricing algorithms, and project-curated Benue Gazetteer address compilations belong exclusively to Victoria Travels Bus Company Nigeria Limited or its licensors.',
      ],
    },
    {
      id: 'permitted-use',
      heading: '2. Limited License & Restrictions',
      paragraphs: [
        'We grant you a personal, non-exclusive, revocable, non-transferable license to use our mobile applications and web portal strictly for requesting rides, fulfilling dispatched Captain trips, or reviewing public informational resources. You may not reverse-engineer, scrape, mirror, or redistribute proprietary API endpoints, fare algorithms, or branded visual assets without written consent.',
      ],
    },
    {
      id: 'notices',
      heading: '3. Copyright & Trademark Infringement Notices',
      paragraphs: [
        'To report suspected unauthorized use of copyrighted works or trademarks on Victoria Rides, send a detailed written notice identifying the protected work, the location of the alleged infringement, and your contact signature to support@victoriaride.com (Attn: Legal & IP Department, Makurdi).',
      ],
    },
  ],
};

export const ACCESSIBILITY_DOC = {
  slug: 'accessibility',
  title: 'Accessibility Policy',
  shortTitle: 'Accessibility Policy',
  category: 'Platform Policies',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Our commitment to WCAG 2.1 AA digital accessibility across web and Flutter mobile apps, accommodation for passengers with disabilities, service animals, and foldable mobility aids.',
  sections: [
    {
      id: 'digital-commitment',
      heading: '1. Digital Accessibility Commitment (WCAG 2.1 AA)',
      paragraphs: [
        'Victoria Rides strives to align our web portal and Flutter mobile applications with Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards, emphasizing high-contrast typography, semantic button labels for screen readers (TalkBack and VoiceOver), keyboard navigability, and generous touch targets.',
      ],
    },
    {
      id: 'physical-accommodations',
      heading: '2. Service Animals & Assistive Mobility Devices',
      bullets: [
        'Service Animals: Captains must accommodate riders accompanied by trained service animals in compliance with applicable law and must never refuse a ride or impose cleaning fees solely due to a service animal.',
        'Foldable Wheelchairs & Walkers: Standard and Premium sedan Captains should assist reasonably with stowing foldable wheelchairs, crutches, or walkers safely in the trunk at no extra surcharge.',
      ],
    },
    {
      id: 'feedback',
      heading: '3. Accessibility Support & Feedback',
      paragraphs: [
        'If you encounter an accessibility barrier on our website, Rider app, or Driver app, please email support@victoriaride.com or reach our Support Hub so our engineering and operations teams can assist immediately.',
      ],
    },
  ],
};

export const MAP_ATTRIBUTIONS_DOC = {
  slug: 'map-attributions',
  title: 'Map & Place Data Attribution',
  shortTitle: 'Map Attributions',
  category: 'Platform Policies',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Open-data licenses and third-party mapping SDK attributions matching the exact Flutter stack: Mapbox, OpenStreetMap, Geoapify, Victoria Curated Gazetteer, GeoNames, Wikidata, and Overture Maps Foundation.',
  sections: [
    {
      id: 'mapping-sdk-stack',
      heading: '1. Map Rendering, Routing & Geocoding Stack',
      paragraphs: [
        'Both the Victoria Rides Rider (`vtrides`) and Driver (`victoriarides`) Flutter applications render interactive street maps via `flutter_map` layered across the following mapping and geocoding providers:',
      ],
      bullets: [
        'Mapbox Platform (`navigation-preview-day-v4` raster tiles, Directions API v5, and Mapbox Geocoding API) — © Mapbox. Used for road-following navigation polylines, turn-by-turn steps, and primary map styling.',
        'OpenStreetMap (Fallback Base Tiles) — Map data © OpenStreetMap contributors, licensed under the Open Data Commons Open Database License (ODbL). Displayed automatically whenever Mapbox tiles are unavailable.',
        'Geoapify Geocoding API — Used as an automated cloud geocoding fallback for address autocomplete and reverse-geocoding outside local gazetteer coverage.',
      ],
    },
    {
      id: 'gazetteer-open-data',
      heading: '2. Victoria Benue Gazetteer & Open-Data Sources',
      paragraphs: [
        'To guarantee ultra-fast, offline-capable local landmark search across Makurdi, Gboko, Otukpo, Katsina-Ala, and Vandeikya, both apps sync a versioned gazetteer snapshot from `/api/v1/places/gazetteer`. Live attribution metadata below is also synchronized dynamically with `GET /api/v1/places/gazetteer/attribution`:',
      ],
      liveAttributionList: true,
    },
  ],
};
