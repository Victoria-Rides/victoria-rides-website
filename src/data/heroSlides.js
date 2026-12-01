import slide1 from '../assets/hero/slide-1.jpg';
import slide2 from '../assets/hero/slide-2.jpg';
import slide3 from '../assets/hero/slide-3.jpg';
import slide4 from '../assets/hero/slide-4.jpg';
import slide5 from '../assets/hero/slide-5.jpg';

/**
 * Easy-to-swap configuration array for the 5-slide HeroCrossfade visual engine.
 * Each entry includes preloaded image reference, SEO/accessibility alt copy,
 * a dynamic theme pill, and contextual caption copy.
 */
export const HERO_SLIDES = [
  {
    id: 'urban-fleet',
    src: slide1,
    alt: 'Modern emerald and black Victoria Rides executive sedans cruising along a sunlit tree-lined Nigerian city avenue',
    pill: 'Standard · Premium · VVIP',
    captionTitle: 'Executive Urban Fleet',
    captionDetail:
      'Well-maintained sedans and SUVs across Standard, Premium, and VVIP categories.',
    objectPosition: 'center center',
  },
  {
    id: 'captain-welcome',
    src: slide2,
    alt: 'Smiling KYC-verified Victoria Rides Nigerian captain in crisp uniform opening a car door for a passenger',
    pill: 'KYC & ML-Verified Captains',
    captionTitle: 'Courteous Verified Captains',
    captionDetail:
      'Every driver completes 5-document KYC screening, NIN verification, and background consent.',
    objectPosition: 'center 25%',
  },
  {
    id: 'digital-mapping',
    src: slide3,
    alt: 'Digital city street map displaying glowing emerald live route polylines, GPS pickup and drop-off pins, and traffic overlays across a river bridge',
    pill: 'Benue Gazetteer + Mapbox Engine',
    captionTitle: 'Local Landmark Precision',
    captionDetail:
      'Over 2,025 curated landmarks layered with real-time Mapbox and Geoapify geocoding.',
    objectPosition: 'center center',
  },
  {
    id: 'cabin-navigation',
    src: slide4,
    alt: 'Smartphone mounted on a modern car dashboard inside a Nigerian city displaying real-time emerald turn-by-turn GPS navigation',
    pill: 'Live Telemetry & Early Drop-Off',
    captionTitle: 'Turn-by-Turn Live Tracking',
    captionDetail:
      'Up to 2 multi-stop waypoints, automated wait timers, and real-time fare recalculation.',
    objectPosition: 'center center',
  },
  {
    id: 'express-courier',
    src: slide5,
    alt: 'Victoria Rides delivery courier beside a white and emerald vehicle handing a sealed kraft parcel to a smiling shop owner in an urban commercial district',
    pill: 'Express Delivery Service',
    captionTitle: 'Door-to-Door Parcel Dispatch',
    captionDetail:
      'Fast urban package and commercial deliveries tracked from pickup to recipient hand-off.',
    objectPosition: 'center 25%',
  },
];
