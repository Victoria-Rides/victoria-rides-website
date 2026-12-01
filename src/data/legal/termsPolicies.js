export const RIDER_TERMS_DOC = {
  slug: 'rider-terms',
  title: 'Rider Terms of Use',
  shortTitle: 'Rider Terms',
  category: 'Core Agreements',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Terms governing passenger access, Daily Rides, Reserve scheduling, intermediate stopovers, upfront fares, Paystack wallet funding, and early drop-off requests.',
  sections: [
    {
      id: 'scope',
      heading: '1. Contractual Relationship & Acceptance',
      paragraphs: [
        'These Rider Terms of Use ("Terms") govern your access to and use of the Victoria Rides (VT Rides) passenger mobile application and web services operated by Victoria Travels Bus Company Nigeria Limited ("Victoria Rides", "we", "our", or "us"). By creating an account, accepting our in-app legal consent gate, or requesting a ride or delivery, you agree to be bound by these Terms.',
        'Victoria Rides provides a technology platform connecting riders with independent, KYC-verified Drivers ("Captains") offering urban mobility and express parcel delivery across Nigeria. Victoria Rides itself is not a common carrier; transportation services are fulfilled by participating licensed Captains.',
      ],
    },
    {
      id: 'eligibility',
      heading: '2. Eligibility, Accounts & Security',
      paragraphs: [
        'You must be at least 18 years of age (or have legal guardian supervision where permitted by Nigerian law) and maintain accurate registration information, including a verified phone number and email address.',
      ],
      bullets: [
        'You are responsible for safeguarding your login credentials, SMS/email OTP codes, and optional TOTP Two-Factor Authentication (2FA) recovery codes.',
        'Sharing accounts, impersonating another rider, or bypassing verification controls is prohibited.',
        'You may permanently close your account at any time inside Profile → Settings → Delete Account.',
      ],
    },
    {
      id: 'booking-modes',
      heading: '3. Booking Modes, Stopovers & Early Drop-Off',
      paragraphs: [
        'The VT Rides app supports instant Daily Ride bookings, Advance Reserve scheduling (up to 30 days ahead), Saved Places shortcuts, and up to two (2) intermediate stopovers added prior to dispatch.',
      ],
      bullets: [
        'Intermediate Stopovers: Adding stopovers includes a per-stop fee displayed in your upfront estimate. Captains confirm arrival at each waypoint, triggering a free waiting threshold shown on screen before excess waiting time or cancellation applies.',
        'Two-Step Early Drop-Off: If you need to end an active trip prior to your destination, selecting "Request Early Drop-off" generates a recalculated fare from the Victoria Rides server. Your trip ends early only after you confirm the updated fare and the Captain pulls over safely.',
      ],
    },
    {
      id: 'fares-payments',
      heading: '4. Backend-Verified Fares, Wallet & Payments',
      paragraphs: [
        'All estimated and final trip fares are computed strictly by the Victoria Rides backend pricing engine in Nigerian Naira (NGN) based on route distance, estimated duration, active fuel pricing, vehicle category (Standard, Premium, VVIP, Bike, or Delivery Service), stopovers, and applicable wait fees.',
      ],
      bullets: [
        'Accepted Payment Channels: Cash, Victoria Wallet balance, Debit/Credit Card, and Bank Transfer.',
        'Wallet Top-Ups: Adding funds to your Victoria Wallet is processed securely through Paystack and verified against our server before crediting your ledger.',
        'Payment Settlement & Active Trip Recovery: Rides enter a payment confirmation state (`PAYMENT_PENDING`) upon arrival until digital or cash settlement is verified. Unpaid balances may temporarily restrict new ride requests.',
      ],
    },
    {
      id: 'cancellations',
      heading: '5. Cancellations, Wait Times & Conduct',
      paragraphs: [
        'You may cancel a ride prior to pickup via the in-app cancel modal. Reasonable cancellation or no-show fees may apply if a Captain has already traveled to your pickup pin or waited beyond the complimentary wait window.',
        'Riders must treat Captains and vehicles with respect, wear seatbelts, and refrain from carrying illegal or hazardous items in compliance with our Safety & Community Guidelines.',
      ],
    },
    {
      id: 'liability',
      heading: '6. Disclaimers, Liability & Governing Law',
      paragraphs: [
        'To the fullest extent permitted by the laws of the Federal Republic of Nigeria, Victoria Rides provides the platform "as is" without guarantee of uninterrupted availability due to cellular networks or GPS signal variance. Disputes arising under these Terms are governed by the laws of the Federal Republic of Nigeria, with primary administrative offices in Makurdi, Benue State.',
      ],
    },
  ],
};

export const DRIVER_TERMS_DOC = {
  slug: 'driver-terms',
  title: 'Driver Partner Terms & Conditions',
  shortTitle: 'Driver Partner Terms',
  category: 'Core Agreements',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Terms governing independent Captain onboarding, 5-document KYC compliance, vehicle categories, foreground/background GPS operation, stopover settlement, and Nigerian bank payouts.',
  sections: [
    {
      id: 'relationship',
      heading: '1. Independent Captain Relationship',
      paragraphs: [
        'These Driver Partner Terms & Conditions ("Captain Terms") govern your access to the Victoria Rides Driver mobile application operated by Victoria Travels Bus Company Nigeria Limited. Approved Captains operate as independent transportation or delivery providers choosing when to toggle Online/Offline (`online-status`). Nothing herein creates an employment, agency, or joint-venture relationship.',
      ],
    },
    {
      id: 'kyc-verification',
      heading: '2. Mandatory KYC, Face Screening & Vehicle Registration',
      paragraphs: [
        'To maintain rider trust, Captains may not accept dispatch requests until completing full digital onboarding and receiving `APPROVED` status from the Victoria Rides Compliance Team (typical review window: 24–48 business hours).',
      ],
      bullets: [
        'Profile Selfie Validation: Your Captain photo is verified on-device via Google ML Kit Face Detection to ensure a single, clear portrait matching your identity documents.',
        'Five Required KYC Documents (JPEG, PNG, or PDF up to 2MB): Valid Driver’s License, NIN Slip / Government Identity Document, Proof of Address (matching registered Nigerian State and LGA), Vehicle Registration Certificate, and Active Vehicle Insurance.',
        'Vehicle Category Assignment: You must upload front and back vehicle photographs and select an accurate category (Standard, Premium, VVIP, Bike, or Delivery Service). Admin reviewers verify physical category eligibility.',
        'Background Check Consent: You must review and execute digital Background Check Consent prior to KYC submission.',
      ],
    },
    {
      id: 'operations-gps',
      heading: '3. Dispatch Operations & Background Location Usage',
      paragraphs: [
        'When you toggle Online in the Driver app, a persistent foreground notification ("Victoria Rides — Tracking your location") operates alongside foreground and background GPS telemetry (`ACCESS_FINE_LOCATION` and `ACCESS_BACKGROUND_LOCATION`) so nearby riders can match accurately and active routes update continuously even if your navigation screen is minimized.',
      ],
      bullets: [
        'Trip Integrity: Captains must follow agreed routes or rider-approved stopovers, trigger Arrive/Start/Complete transitions honestly at real locations, and confirm cash receipts promptly via the settlement flow.',
        'Early Drop-Off & Stopovers: Captains must honor approved stopovers (wait times are compensated automatically after the free wait threshold) and pull over safely upon receiving a confirmed Early Drop-Off instruction.',
      ],
    },
    {
      id: 'earnings-payouts',
      heading: '4. Fares, Platform Fee & Nigerian Bank Withdrawals',
      paragraphs: [
        'Fare calculations and platform commission splits are governed by server-side pricing rules. Net Captain earnings credit directly to your Driver Wallet ledger in kobo/Naira upon trip settlement.',
        'You may register verified Nigerian commercial or microfinance bank accounts (verified via Paystack bank lookup) and withdraw available funds to your default payout account subject to standard inter-bank settlement schedules.',
      ],
    },
    {
      id: 'suspension',
      heading: '5. Account Quality, Suspension & Termination',
      paragraphs: [
        'Expired insurance/licenses, consistently low safety ratings, cash extortion, fraud, or breach of Safety Guidelines may result in temporary KYC resubmission requests (`RESUBMISSION_REQUIRED`) or permanent deactivation. You may delete your account anytime inside Settings.',
      ],
    },
  ],
};

export const PACKAGE_DELIVERY_TERMS_DOC = {
  slug: 'package-delivery-terms',
  title: 'Package & Parcel Delivery Terms of Use',
  shortTitle: 'Package Delivery Terms',
  category: 'Core Agreements',
  effectiveDate: 'December 1, 2026',
  lastUpdated: 'December 1, 2026',
  summary:
    'Rules for on-demand urban parcel and commercial courier dispatches under the Delivery Service category, covering prohibited items, weight/value limits, hand-off verification, and liability.',
  sections: [
    {
      id: 'delivery-service',
      heading: '1. Scope of Delivery Service',
      paragraphs: [
        'When selecting the `DELIVERY_SERVICE` category inside Victoria Rides, you request an approved courier Captain (by motorcycle or enclosed delivery vehicle) to transport lawful sealed packages from a designated pickup address to a named drop-off recipient within our supported service zones.',
      ],
    },
    {
      id: 'weight-value-limits',
      heading: '2. Packaging, Weight, Size & Declared Value Limits',
      paragraphs: [
        'Senders are solely responsible for properly sealing, cushioning, and labeling parcels prior to Captain arrival.',
      ],
      bullets: [
        'Maximum Weight: Up to 20 kg (44 lbs) for Motorcycle (`BIKE` / Express) couriers and up to 50 kg for Sedan/Hatchback Delivery partners, fitting comfortably inside the vehicle cargo compartment or delivery box.',
        'Maximum Dimensions: Packages carried by motorcycle courier must not exceed 50 cm x 45 cm x 45 cm.',
        'Maximum Declared Value: Express urban courier trips are intended for everyday commercial parcels valued up to ₦250,000 per consignment unless supplemental commercial coverage is agreed in writing.',
      ],
    },
    {
      id: 'prohibited-items',
      heading: '3. Strictly Prohibited Items',
      paragraphs: [
        'Couriers have the right to inspect outer packaging and refuse any consignment reasonably suspected of containing restricted cargo:',
      ],
      bullets: [
        'Firearms, ammunition, explosives, fireworks, compressed gases, or flammable fuels.',
        'Illicit drugs, narcotics, controlled psychotropic substances, or counterfeit pharmaceuticals.',
        'Currency/cash bundles exceeding incidental change, bearer negotiable instruments, gold bullion, or unset precious stones.',
        'Live animals, human remains, biohazards, toxic chemicals, or foul-smelling unsealed perishables.',
        'Stolen property or items whose possession/transport violates Nigerian federal or state law.',
      ],
    },
    {
      id: 'handoff-verification',
      heading: '4. Sender & Recipient Hand-Off Verification',
      paragraphs: [
        'You must provide accurate recipient phone details and ensure an authorized person is available at the drop-off pin to receive the parcel. Captains track arrival and drop-off coordinates on the Victoria Rides platform and may confirm recipient identity or record delivery confirmation before completing the trip.',
        'If a recipient is unreachable after the complimentary wait threshold, the Captain will contact Support or coordinate a return trip at the applicable return fare.',
      ],
    },
    {
      id: 'liability-claims',
      heading: '5. Inspection, Risk & Liability Cap',
      paragraphs: [
        'Because Victoria Rides acts as a dispatch marketplace, neither Victoria Rides nor the Captain is liable for internal concealed damage arising from inadequate sender packaging, natural spoilage of perishable food, or undeclared high-value electronics.',
        'For verified loss or physical transit damage proven to be directly caused during an active on-platform delivery, total platform compensation is capped at the lesser of the documented replacement cost or ₦50,000 per parcel, provided a formal report is submitted via the Support Hub within 24 hours of trip completion.',
      ],
    },
  ],
};
