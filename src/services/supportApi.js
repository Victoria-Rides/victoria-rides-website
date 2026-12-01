/**
 * @fileoverview API service layer connecting the Victoria Rides Web Portal
 * to the live Koyeb backend OpenAPI endpoints.
 *
 * Verified live endpoints:
 * - GET /api/v1/support (alias: GET /api/v1/support/contact)
 * - GET /api/v1/drivers/vehicle-categories
 * - GET /api/v1/places/gazetteer/attribution
 * - GET /api/v1/places/gazetteer/search
 */

export const API_BASE_URL =
  import.meta.env?.VITE_API_BASE_URL ||
  'https://historical-irma-easyclickictltd-90ebad9c.koyeb.app/api/v1';

/**
 * @typedef {Object} SupportOffice
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} mobileNumber
 * @property {string} whatsappNumber
 * @property {string} location
 * @property {string} address
 * @property {string} operatingHours
 * @property {boolean} isPrimary
 */

/**
 * @typedef {Object} EmergencyContact
 * @property {string} id
 * @property {string} name
 * @property {string} number
 */

/**
 * @typedef {Object} SupportDirectory
 * @property {string} supportEmail
 * @property {string} supportPhone
 * @property {string} supportPhoneAlt
 * @property {string} whatsappNumber
 * @property {string} physicalAddress
 * @property {string} city
 * @property {string} state
 * @property {string|null} country
 * @property {string} operatingHours
 * @property {string} websiteUrl
 * @property {string|null} faqUrl
 * @property {string|null} updatedAt
 * @property {SupportOffice[]} offices
 * @property {EmergencyContact[]} emergencyContacts
 * @property {'live'|'fallback'} source
 */

/**
 * @typedef {Object} VehicleCategoryItem
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} icon
 */

/**
 * @typedef {Object} GazetteerAttributionItem
 * @property {string} name
 * @property {string} license
 * @property {string} attribution
 * @property {string} [url]
 * @property {string} [note]
 */

/** Fallback mirror matching the observed live /api/v1/support response. */
export const FALLBACK_SUPPORT_DIRECTORY = {
  supportEmail: 'support@victoriaride.com',
  supportPhone: '080123456789',
  supportPhoneAlt: '08123456789',
  whatsappNumber: '081254569874',
  physicalAddress:
    'Suite 1, Ground Floor Victoria Atorough Tyough Complex Wurukum',
  city: 'Makurdi',
  state: 'Benue',
  country: 'Nigeria',
  operatingHours: '24/7 Customer Support Service',
  websiteUrl: 'https://victoriatravels.com.ng',
  faqUrl: null,
  updatedAt: null,
  offices: [
    {
      id: '385d54e3-281f-46cc-8ec1-3025c081259a',
      name: 'Customer Service Officer',
      email: 'info@victoriaride.com',
      mobileNumber: '08164790120',
      whatsappNumber: '08164790120',
      location: 'MAKURDI',
      address: 'Victoria Atorough Tyough Complex, Makurdi',
      operatingHours: '8:00 AM - 8:00 PM',
      isPrimary: true,
    },
  ],
  emergencyContacts: [
    { id: 'c565ab01-206b-4cb0-ba7f-d835061155d4', name: 'ARMY', number: '991' },
    { id: '2aacea50-0112-44be-8a2d-6521318c708d', name: 'POLICE', number: '911' },
  ],
  source: 'fallback',
};

export const FALLBACK_VEHICLE_CATEGORIES = [
  {
    id: 'STANDARD',
    name: 'Standard',
    description: 'Standard comfortable rides for everyday city travel',
    icon: 'standard',
  },
  {
    id: 'PREMIUM',
    name: 'Premium',
    description: 'High-comfort premium vehicles with top-rated drivers',
    icon: 'premium',
  },
  {
    id: 'VVIP',
    name: 'VVIP',
    description: 'Luxury VIP executive rides for special and executive travel',
    icon: 'vvip',
  },
  {
    id: 'BIKE',
    name: 'Bike',
    description: 'Fast, affordable motorcycle transport',
    icon: 'bike',
  },
  {
    id: 'DELIVERY_SERVICE',
    name: 'Delivery Service',
    description: 'On-demand package, parcel, and courier delivery',
    icon: 'delivery',
  },
];

export const FALLBACK_GAZETTEER_SOURCES = [
  {
    name: 'curated',
    license: 'project-owned',
    attribution: 'VT Rides / local curation',
  },
  {
    name: 'geonames',
    license: 'CC-BY-4.0',
    attribution: 'GeoNames (https://www.geonames.org/) - CC BY 4.0',
  },
  {
    name: 'wikidata',
    license: 'CC0-1.0',
    attribution: 'Wikidata (https://www.wikidata.org/) - CC0',
  },
  {
    name: 'overture',
    license: 'CDLA-Permissive-2.0',
    attribution:
      'Overture Maps Foundation places theme - CDLA Permissive 2.0 (Meta, Microsoft, PinMeTo et al.); Foursquare-sourced records excluded',
  },
];

/**
 * Formats Nigerian & international phone strings with clear digit spacing
 * while keeping short emergency numbers intact.
 * @param {string} raw
 * @returns {string}
 */
export function formatPhoneDisplay(raw) {
  if (!raw) return '';
  const trimmed = String(raw).trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return trimmed;
  if (digits.length <= 4) return digits;

  if (digits.startsWith('234')) {
    let rest = digits.slice(3);
    if (rest.startsWith('0') && rest.length === 11) rest = rest.slice(1);
    if (rest.length === 10) {
      return `+234 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`;
    }
  }

  if (!hasPlus && digits.length === 11 && digits.startsWith('0')) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }

  if (!hasPlus && digits.length === 12 && digits.startsWith('0')) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 8)} ${digits.slice(8)}`;
  }

  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

/**
 * Builds a clean WhatsApp `https://wa.me/...` link from a Nigerian/global number.
 * @param {string} raw
 * @param {string} [prefillText]
 * @returns {string}
 */
export function buildWhatsAppUrl(raw, prefillText = '') {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length >= 11) {
    digits = `234${digits.slice(1)}`;
  }
  const base = `https://wa.me/${digits}`;
  return prefillText ? `${base}?text=${encodeURIComponent(prefillText)}` : base;
}

/**
 * Fetches JSON with an abort timeout.
 * @param {string} url
 * @param {RequestInit} [options]
 * @param {number} [timeoutMs=8000]
 */
async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options.headers || {}),
      },
    });
    if (!res.ok) {
      const err = new Error(`Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Retrieves dynamic support contact details, regional offices, and emergency
 * numbers from `GET /api/v1/support` (falling back to `/api/v1/support/contact`).
 * @returns {Promise<SupportDirectory>}
 */
export async function fetchSupportInfo() {
  const endpoints = [
    `${API_BASE_URL}/support`,
    `${API_BASE_URL}/support/contact`,
  ];

  for (const endpoint of endpoints) {
    try {
      const payload = await fetchJsonWithTimeout(endpoint);
      const data = payload?.data || payload;
      if (data && (data.supportEmail || data.supportPhone || data.offices)) {
        return {
          ...FALLBACK_SUPPORT_DIRECTORY,
          ...data,
          offices:
            Array.isArray(data.offices) && data.offices.length > 0
              ? data.offices
              : FALLBACK_SUPPORT_DIRECTORY.offices,
          emergencyContacts:
            Array.isArray(data.emergencyContacts) &&
            data.emergencyContacts.length > 0
              ? data.emergencyContacts
              : FALLBACK_SUPPORT_DIRECTORY.emergencyContacts,
          source: 'live',
        };
      }
    } catch {
      // Try next endpoint before falling back.
    }
  }

  return { ...FALLBACK_SUPPORT_DIRECTORY };
}

/**
 * Fetches active vehicle categories from `GET /api/v1/drivers/vehicle-categories`.
 * @returns {Promise<{categories: VehicleCategoryItem[], source: 'live'|'fallback'}>}
 */
export async function fetchVehicleCategories() {
  try {
    const payload = await fetchJsonWithTimeout(
      `${API_BASE_URL}/drivers/vehicle-categories`
    );
    const list = payload?.data;
    if (Array.isArray(list) && list.length > 0) {
      return { categories: list, source: 'live' };
    }
  } catch {
    // Use verified fallback categories.
  }
  return { categories: FALLBACK_VEHICLE_CATEGORIES, source: 'fallback' };
}

/**
 * Fetches live gazetteer source attributions from
 * `GET /api/v1/places/gazetteer/attribution`.
 * @returns {Promise<{sources: GazetteerAttributionItem[], source: 'live'|'fallback'}>}
 */
export async function fetchGazetteerAttribution() {
  try {
    const payload = await fetchJsonWithTimeout(
      `${API_BASE_URL}/places/gazetteer/attribution`
    );
    const list = Array.isArray(payload) ? payload : payload?.sources;
    if (Array.isArray(list) && list.length > 0) {
      return { sources: list, source: 'live' };
    }
  } catch {
    // Use verified fallback sources.
  }
  return { sources: FALLBACK_GAZETTEER_SOURCES, source: 'fallback' };
}

/**
 * Generates a deterministic ticket reference and dispatches a support inquiry.
 *
 * Attempts live ticket submission if the backend deploys `/support/inquiries`
 * or `/support/contact` POST routes; otherwise prepares instant one-click
 * email & WhatsApp escalation payloads using the live directory from `GET /api/v1/support`.
 *
 * @param {Object} form
 * @param {string} form.name
 * @param {string} form.email
 * @param {string} [form.phone]
 * @param {string} form.role
 * @param {string} form.topic
 * @param {string} form.message
 * @param {SupportDirectory} directory
 */
export async function submitSupportInquiry(form, directory) {
  const referenceId = `VR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const activeDir = directory || FALLBACK_SUPPORT_DIRECTORY;

  const payload = {
    referenceId,
    name: form.name.trim(),
    email: form.email.trim(),
    phone: (form.phone || '').trim(),
    role: form.role,
    topic: form.topic,
    message: form.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  for (const endpoint of [
    `${API_BASE_URL}/support/inquiries`,
    `${API_BASE_URL}/support/contact`,
  ]) {
    try {
      const response = await fetchJsonWithTimeout(
        endpoint,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
        6000
      );
      return {
        mode: 'api',
        referenceId: response?.data?.referenceId || referenceId,
        mailtoUrl: null,
        whatsappUrl: null,
        targetEmail: activeDir.supportEmail,
      };
    } catch {
      // Backend currently exposes read-only GET /api/v1/support in OpenAPI; continue to direct relay.
    }
  }

  const emailSubject = `[Victoria Rides ${form.role}] ${form.topic} (${referenceId})`;
  const emailBody = [
    `Reference ID: ${referenceId}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    `User Role: ${payload.role}`,
    `Topic: ${payload.topic}`,
    '',
    'Message:',
    payload.message,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    mode: 'relay',
    referenceId,
    targetEmail: activeDir.supportEmail,
    mailtoUrl: `mailto:${encodeURIComponent(
      activeDir.supportEmail
    )}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
      emailBody
    )}`,
    whatsappUrl: buildWhatsAppUrl(
      activeDir.whatsappNumber || activeDir.supportPhone,
      emailBody
    ),
  };
}
