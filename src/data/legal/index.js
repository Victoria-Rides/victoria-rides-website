import {
  DRIVER_TERMS_DOC,
  PACKAGE_DELIVERY_TERMS_DOC,
  RIDER_TERMS_DOC,
} from './termsPolicies.js';
import {
  PRIVACY_POLICY_DOC,
  SAFETY_GUIDELINES_DOC,
} from './privacyAndSafety.js';
import {
  ACCESSIBILITY_DOC,
  COOKIE_POLICY_DOC,
  INTELLECTUAL_PROPERTY_DOC,
  MAP_ATTRIBUTIONS_DOC,
  PROMOTIONS_REFERRALS_DOC,
} from './platformPolicies.js';

/**
 * Complete 10-document Legal & Compliance directory required for Google Play Console,
 * Apple App Store, NDPR/NDPA, and GDPR compliance.
 */
export const LEGAL_DOCUMENTS = [
  RIDER_TERMS_DOC,
  DRIVER_TERMS_DOC,
  PRIVACY_POLICY_DOC,
  SAFETY_GUIDELINES_DOC,
  PACKAGE_DELIVERY_TERMS_DOC,
  PROMOTIONS_REFERRALS_DOC,
  COOKIE_POLICY_DOC,
  INTELLECTUAL_PROPERTY_DOC,
  ACCESSIBILITY_DOC,
  MAP_ATTRIBUTIONS_DOC,
];

export const DEFAULT_LEGAL_SLUG = 'privacy-policy';

export function getLegalDocument(slug) {
  return (
    LEGAL_DOCUMENTS.find((doc) => doc.slug === slug) ||
    LEGAL_DOCUMENTS.find((doc) => doc.slug === DEFAULT_LEGAL_SLUG)
  );
}
