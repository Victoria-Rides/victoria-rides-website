export const PRIVACY_POLICY_DOC = {
  slug: 'privacy-policy',
  title: 'Privacy Policy (Riders & Drivers)',
  shortTitle: 'Privacy Policy',
  category: 'Privacy & Safety',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Complete NDPR & GDPR disclosure detailing foreground/background GPS collection, Paystack payments, KYC documents, ML Kit photo checks, crash diagnostics, and account deletion.',
  sections: [
    {
      id: 'overview',
      heading: '1. Data Controller & Regulatory Alignment',
      paragraphs: [
        'Victoria Travels Bus Company Nigeria Limited ("Victoria Rides", "we", "our") respects your privacy and processes personal data in compliance with the Nigeria Data Protection Act (NDPA 2023) / NDPR, Google Play User Data policies, Apple App Store privacy guidelines, and applicable international privacy principles (GDPR).',
      ],
    },
    {
      id: 'data-collected',
      heading: '2. Information We Collect',
      bullets: [
        'Account & Identity Profile: First name, last name, email address, phone number, password hash, date of birth, gender, Google Sign-In OAuth identifier (if used), and Two-Factor Authentication (TOTP) secrets/hashed recovery codes.',
        'Driver Partner KYC & Vehicle Data: Driver’s license, NIN slip / identity document, proof of residential address (Nigerian State and LGA), vehicle registration & insurance certificates, make/model/year/color/plate number, vehicle front/back photographs, and signed background check consent records.',
        'Profile Selfie Validation: Driver profile portraits are checked on-device using Google ML Kit Face Detection strictly to verify that one clear human face is visible before uploading the image. No biometric facial geometry templates are extracted or stored for surveillance.',
        'Financial & Settlement Data: Wallet ledger balances, trip fare breakdowns (in kobo/NGN), Paystack transaction references, and (for Drivers) payout Nigerian bank account numbers, bank codes, and account holder names.',
        'Trip, Chat & Safety Communications: Pickup/drop-off coordinates, intermediate stopovers, early drop-off requests, in-ride text messages, driver ratings, and support inquiries.',
        'Diagnostics & Crash Telemetry: When an unexpected error occurs, the apps may transmit anonymized or session-linked crash stack traces, device OS version, app version, and up to 40 sanitized navigation/network breadcrumbs via `POST /api/v1/crash-reports` with sensitive tokens and personal fields redacted.',
      ],
    },
    {
      id: 'location-gps',
      heading: '3. Foreground & Background GPS Location Collection',
      paragraphs: [
        'Accurate location data is essential to operate Victoria Rides reliably:',
      ],
      bullets: [
        'Rider App (`VT Rides`): Collects foreground precise and coarse GPS location (`ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `NSLocationWhenInUseUsageDescription`) only when the app is open to display nearby pickups, compute accurate route distances/fares, and monitor live active rides. Pickup addresses are resolved local-first against our cached Benue Gazetteer before querying Mapbox or Geoapify.',
        'Driver App (`Victoria Rides Driver`): Collects foreground AND background GPS location (`ACCESS_BACKGROUND_LOCATION` and Android `FOREGROUND_SERVICE_LOCATION` with a visible persistent notification reading "Victoria Rides — Tracking your location") whenever a Captain is toggled Online or carrying out an active trip. Background location stops immediately when the Captain toggles Offline, logs out, or deletes their account.',
      ],
    },
    {
      id: 'third-party-processors',
      heading: '4. Third-Party SDKs & Service Providers',
      paragraphs: [
        'We do not sell your personal data. We share minimum necessary data solely with the operational processors integrated in our apps:',
      ],
      bullets: [
        'Paystack: Processes Naira wallet top-ups, debit card checkouts, transaction verification, and Nigerian bank account payout verification.',
        'Mapbox, OpenStreetMap & Geoapify: Receive route origin/destination coordinates and search queries only when needed beyond the on-device Benue Gazetteer to render tiles, directions, and address geocoding.',
        'Google Firebase (FCM) & Google Sign-In: Delivers push notifications (incoming rides, driver arrival, KYC approval, payment receipts) and optional social authentication.',
        'Google ML Kit: Executes local, on-device face-presence screening on Captain profile photo uploads.',
      ],
    },
    {
      id: 'retention-deletion',
      heading: '5. Data Retention & Self-Service Account Deletion',
      paragraphs: [
        'We retain personal data only as long as necessary to provide trips, satisfy statutory Nigerian tax/transport regulations, and resolve safety disputes.',
        'How to Delete Your Account & Data: Both the Rider App and Driver App provide immediate in-app permanent deletion under Profile → Settings → Delete Account, and our web portal provides verified self-service deletion at /delete-account (both powered by `DELETE /api/v1/users/me`). Upon confirmation with a selected reason, active refresh tokens, notification tokens, background location tracking, saved local preferences, and personal profile records are permanently erased or anonymized where financial ledger retention is legally mandated. You may also request deletion via email to support@victoriaride.com.',
      ],
    },
    {
      id: 'your-rights',
      heading: '6. Your Privacy Rights & Contact',
      paragraphs: [
        'Under the Nigeria Data Protection Act and GDPR principles, you have the right to access, rectify, port, restrict, or delete your personal data, and to withdraw consent (such as OS location permissions or marketing preferences). Contact our Privacy Desk anytime at support@victoriaride.com or visit Suite 1, Ground Floor Victoria Atorough Tyough Complex, Wurukum, Makurdi, Benue State, Nigeria.',
      ],
    },
  ],
};

export const SAFETY_GUIDELINES_DOC = {
  slug: 'safety-guidelines',
  title: 'Safety & Community Guidelines',
  shortTitle: 'Safety Guidelines',
  category: 'Privacy & Safety',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Community standards under Victoria Shield™ for Riders, Captains, and Courier partners — covering respect, sobriety, vehicle roadworthiness, and zero tolerance.',
  sections: [
    {
      id: 'mutual-respect',
      heading: '1. Mutual Respect & Anti-Discrimination',
      paragraphs: [
        'Victoria Rides serves diverse communities across Nigeria. Riders, Captains, and delivery recipients must treat one another with dignity. Discrimination, verbal abuse, threats, unwelcome physical contact, or harassment based on gender, ethnicity, religion, disability, or background leads to immediate account termination.',
      ],
    },
    {
      id: 'physical-safety',
      heading: '2. Zero Tolerance for Drugs, Alcohol & Reckless Driving',
      bullets: [
        'Captains must never operate a vehicle under the influence of alcohol, narcotics, or impairing medication.',
        'Seatbelts must be fastened by all vehicle occupants; Bike riders and passengers must wear approved protective crash helmets.',
        'Speed limits, traffic signals, and Nigerian Federal Road Safety Corps (FRSC) regulations must be strictly obeyed at all times.',
      ],
    },
    {
      id: 'vehicle-identity-integrity',
      heading: '3. Captain Identity & Vehicle Integrity',
      paragraphs: [
        'The Captain picking up a rider must strictly match the verified profile name, portrait, vehicle make/model/color, and plate number displayed in the Rider app. Account sharing or substituting unverified vehicles without re-registering through KYC is strictly forbidden.',
      ],
    },
    {
      id: 'fraud-platform-integrity',
      heading: '4. Fare Integrity & Cash Coercion',
      paragraphs: [
        'Captains must honor upfront backend fares, confirmed stopover additions, and official recalculated Early Drop-Off totals. Demanding off-app cash surcharges, intentionally taking circuitous routes to inflate fares, or colluding in fake trip requests violates our Terms.',
      ],
    },
    {
      id: 'emergency-escalation',
      heading: '5. Emergency Reporting & Victoria Shield™',
      paragraphs: [
        'In an active emergency, use the Emergency Contact button inside the Ride-in-Progress screen to dial Police (911), Army/Security (991), or local Victoria Rides Customer Care directly, or contact our 24/7 Support Line listed in the Support Hub.',
      ],
    },
  ],
};
