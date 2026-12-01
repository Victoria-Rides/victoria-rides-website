export const FAQ_CATEGORIES = [
  'All',
  'Riders',
  'Drivers',
  'Payments & Wallet',
  'Package Delivery',
  'Safety',
];

export const FAQ_ITEMS = [
  {
    id: 'r1',
    category: 'Riders',
    question: 'How do I book a ride or reserve one ahead of time?',
    answer:
      'Open the Victoria Rides (VT Rides) app, confirm your auto-detected GPS or Benue Gazetteer pickup location, and tap "Where to?" to book an instant Daily Ride. To schedule a trip up to 30 days ahead, tap "Reserve" on your home dashboard.',
  },
  {
    id: 'r2',
    category: 'Riders',
    question: 'Can I make multiple stops during a single trip?',
    answer:
      'Yes. You can add up to 2 intermediate stopovers when requesting your ride so the backend calculates the total fare upfront. Your driver will confirm arrival and completion at each waypoint.',
  },
  {
    id: 'r3',
    category: 'Riders',
    question: 'What if I need to end my ride earlier than planned?',
    answer:
      'During an active trip, tap "Request Early Drop-off" inside the in-progress ride screen. Victoria Rides recalculates your fare based on distance traveled and asks you to confirm before instructing your driver to pull over safely.',
  },
  {
    id: 'r4',
    category: 'Riders',
    question: 'Why does local address search work so fast in Benue State?',
    answer:
      'Both mobile apps sync a local versioned gazetteer snapshot containing 2,025+ curated Makurdi, Gboko, Otukpo, Katsina-Ala, and Vandeikya landmarks, layered seamlessly with Mapbox and Geoapify geocoding.',
  },
  {
    id: 'd1',
    category: 'Drivers',
    question: 'What documents are required to become a Victoria Rides Captain?',
    answer:
      'You need 5 documents in JPEG, PNG, or PDF format (up to 2MB each): valid Driver’s License, NIN Slip / Identity Document, Proof of Address (utility bill or bank statement), Vehicle Registration, and active Vehicle Insurance, plus front and back photos of your vehicle and background-check consent.',
  },
  {
    id: 'd2',
    category: 'Drivers',
    question: 'Which vehicle categories can I register as a driver?',
    answer:
      'During vehicle registration in the Driver app, you select from live backend categories: Standard, Premium, VVIP, Bike (motorcycle), or Delivery Service (parcel & courier).',
  },
  {
    id: 'd3',
    category: 'Drivers',
    question: 'How long does driver KYC approval take?',
    answer:
      'Standard verification takes 24 to 48 business hours. You can watch live document and background-check progress on the Approval Pending screen or tap "Contact Support" to view our Makurdi office address and support channels.',
  },
  {
    id: 'p1',
    category: 'Payments & Wallet',
    question: 'What payment methods are accepted on Victoria Rides?',
    answer:
      'Riders can pay with Cash, their in-app Victoria Wallet, Debit Card, or Bank Transfer. Wallet top-ups are processed securely through Paystack and verified against the Victoria Rides backend.',
  },
  {
    id: 'p2',
    category: 'Payments & Wallet',
    question: 'How do drivers withdraw their earnings?',
    answer:
      'Captains can link one or more Nigerian bank accounts in the Driver app (Wallets tab), designate a default payout account, and withdraw available balance directly to their bank.',
  },
  {
    id: 'p3',
    category: 'Payments & Wallet',
    question: 'How are fares calculated and locked?',
    answer:
      'Every fare is generated strictly by the Victoria Rides backend server based on route distance, duration, active fuel pricing, vehicle tier, and any added stopovers. Clients cannot tamper with fares.',
  },
  {
    id: 'k1',
    category: 'Package Delivery',
    question: 'How does express Package & Parcel Delivery work?',
    answer:
      'Select the Delivery Service vehicle category when creating your request to connect with a vetted motorcycle or vehicle courier for point-to-point urban parcel delivery.',
  },
  {
    id: 'k2',
    category: 'Package Delivery',
    question: 'What items are prohibited in Delivery Service shipments?',
    answer:
      'Prohibited items include firearms, explosives, flammable materials, illegal narcotics, counterfeit currency, live animals, hazardous biological/chemical agents, and unsealed high-value cash or bullion.',
  },
  {
    id: 's1',
    category: 'Safety',
    question: 'What happens if I have an emergency during an active ride?',
    answer:
      'Tap the Emergency or Customer Care shield icon on your active trip screen to access live local emergency numbers and Victoria Rides 24/7 customer support officers with one tap.',
  },
  {
    id: 's2',
    category: 'Safety',
    question: 'Can I enable Two-Factor Authentication or delete my account?',
    answer:
      'Yes. Both Rider and Driver apps include TOTP Two-Factor Authentication (compatible with Google Authenticator / Authy + recovery codes) under Profile → Security, as well as permanent self-service Account Deletion under Profile → Settings.',
  },
];
