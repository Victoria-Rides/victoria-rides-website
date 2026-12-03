import faresImg from '../assets/features/feature-fares.jpg';
import choiceImg from '../assets/features/feature-choice.jpg';
import stopoversImg from '../assets/features/feature-stopovers.jpg';
import mapsImg from '../assets/features/feature-maps.jpg';
import paymentsImg from '../assets/features/feature-payments.jpg';
import safetyImg from '../assets/features/feature-safety.jpg';

export const RIDER_FEATURE_IMAGES = {
  'upfront-fares': {
    src: faresImg,
    alt: 'Isometric smartphone route map paired with an emerald Naira fare verification shield',
  },
  'multi-tier': {
    src: choiceImg,
    alt: 'Lineup of Standard emerald sedan, VVIP executive SUV, Bike commuter motorcycle, and Delivery courier vehicle',
  },
  stopovers: {
    src: stopoversImg,
    alt: 'Isometric city map showing a glowing emerald route connecting origin, intermediate wait-timer stopover pins, and destination flag',
  },
  gazetteer: {
    src: mapsImg,
    alt: 'Isometric riverfront town map with emerald GPS radar search pins and magnifying glass landmark highlight',
  },
  'wallet-paystack': {
    src: paymentsImg,
    alt: 'Emerald digital wallet mobile interface paired with contactless debit card, transfer arrows, and cash notes',
  },
  'shield-security': {
    src: safetyImg,
    alt: '3D translucent emerald VT Rides Shield security crest with 2FA padlock and SOS hotline icon',
  },
};
