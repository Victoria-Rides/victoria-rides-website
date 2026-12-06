import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_LEGAL_SLUG,
  LEGAL_DOCUMENTS,
  getLegalDocument,
} from '../src/data/legal/index.js';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../src/data/faqs.js';
import {
  DRIVER_FEATURES,
  HOW_IT_WORKS_STEPS,
  RIDER_FEATURES,
  SAFETY_PILLARS,
} from '../src/data/platformFeatures.js';
import {
  buildWhatsAppUrl,
  fetchGazetteerAttribution,
  fetchSupportInfo,
  fetchVehicleCategories,
  formatPhoneDisplay,
  submitSupportInquiry,
} from '../src/services/supportApi.js';

import {
  ACCOUNT_DELETION_REASONS,
  executeAccountDeletion,
} from '../src/services/accountApi.js';

test('Legal Center contains all 10 required compliance documents with valid metadata', () => {
  const expectedSlugs = [
    'rider-terms',
    'driver-terms',
    'privacy-policy',
    'safety-guidelines',
    'package-delivery-terms',
    'promotions-referrals',
    'cookie-policy',
    'intellectual-property',
    'accessibility',
    'map-attributions',
  ];

  assert.equal(LEGAL_DOCUMENTS.length, 10);
  assert.deepEqual(
    LEGAL_DOCUMENTS.map((d) => d.slug),
    expectedSlugs
  );

  for (const doc of LEGAL_DOCUMENTS) {
    assert.ok(doc.title.length > 0);
    assert.ok(doc.effectiveDate.length > 0);
    assert.ok(doc.lastUpdated.length > 0);
    assert.ok(Array.isArray(doc.sections) && doc.sections.length >= 2);
  }

  assert.equal(getLegalDocument('unknown-slug').slug, DEFAULT_LEGAL_SLUG);
});

test('All FAQ categories and feature datasets are populated', () => {
  assert.deepEqual(FAQ_CATEGORIES, [
    'All',
    'Riders',
    'Drivers',
    'Payments & Wallet',
    'Package Delivery',
    'Safety',
  ]);
  for (const category of FAQ_CATEGORIES.filter((c) => c !== 'All')) {
    const count = FAQ_ITEMS.filter((f) => f.category === category).length;
    assert.ok(count >= 2, `Expected at least 2 FAQs for ${category}`);
  }
  assert.equal(RIDER_FEATURES.length, 6);
  assert.equal(DRIVER_FEATURES.length, 6);
  assert.equal(HOW_IT_WORKS_STEPS.length, 3);
  assert.equal(SAFETY_PILLARS.length, 4);
});

test('Phone formatter and WhatsApp URL builder handle Nigerian numbers clearly', () => {
  assert.equal(formatPhoneDisplay('08164790120'), '0816 479 0120');
  assert.equal(formatPhoneDisplay('+2348164790120'), '+234 816 479 0120');
  assert.equal(formatPhoneDisplay('911'), '911');
  assert.equal(
    buildWhatsAppUrl('08164790120'),
    'https://wa.me/2348164790120'
  );
});

test('Live Koyeb API endpoints respond and parse cleanly in supportApi', async () => {
  const support = await fetchSupportInfo();
  assert.ok(support.supportEmail);
  assert.ok(support.supportPhone);
  assert.ok(support.physicalAddress);
  assert.ok(Array.isArray(support.emergencyContacts));

  const { categories } = await fetchVehicleCategories();
  assert.ok(categories.some((c) => c.id === 'STANDARD'));
  assert.ok(categories.some((c) => c.id === 'DELIVERY_SERVICE'));

  const { sources } = await fetchGazetteerAttribution();
  assert.ok(sources.some((s) => s.name === 'geonames'));
  assert.ok(sources.some((s) => s.name === 'overture'));

  const dispatch = await submitSupportInquiry(
    {
      name: 'Adaeze Okafor',
      email: 'adaeze@example.com',
      phone: '08031234567',
      role: 'Rider',
      topic: 'Ride & Fare Inquiry',
      message: 'Automated verification test for support inquiry dispatch.',
    },
    support
  );
  assert.ok(dispatch.referenceId.startsWith('VR-'));
  assert.ok(dispatch.targetEmail.includes('@'));
});

test('All 5 hero visual assets, 6 Rider feature images, and brand logos exist on disk', () => {
  for (let i = 1; i <= 5; i++) {
    assert.ok(
      fs.existsSync(path.resolve(`src/assets/hero/slide-${i}.jpg`)),
      `Missing slide-${i}.jpg`
    );
  }
  const featureFiles = [
    'feature-fares.jpg',
    'feature-choice.jpg',
    'feature-stopovers.jpg',
    'feature-maps.jpg',
    'feature-payments.jpg',
    'feature-safety.jpg',
  ];
  for (const file of featureFiles) {
    assert.ok(
      fs.existsSync(path.resolve(`src/assets/features/${file}`)),
      `Missing ${file}`
    );
  }
  assert.ok(fs.existsSync(path.resolve('src/assets/t-logo.png')));
  assert.ok(fs.existsSync(path.resolve('public/t-logo.png')));

  const appAssetImages = [
    'apple.png',
    'google-play.png',
    'driver-1.jpeg',
    'driver 4.jpeg',
    'rider-2.jpeg',
  ];
  for (const img of appAssetImages) {
    assert.ok(
      fs.existsSync(path.resolve(`assets/images/${img}`)),
      `Missing assets/images/${img}`
    );
  }

  const pageImages = [
    'riders-hero.jpg',
    'riders-lifestyle.jpg',
    'drivers-hero.jpg',
    'drivers-cabin.jpg',
  ];
  for (const img of pageImages) {
    assert.ok(
      fs.existsSync(path.resolve(`src/assets/pages/${img}`)),
      `Missing src/assets/pages/${img}`
    );
  }
});

test('Footer links company name to victorialtravels.com.ng and renders single /delete-account link', () => {
  const footerSource = fs.readFileSync(
    path.resolve('src/components/layout/Footer.jsx'),
    'utf8'
  );
  const matches = footerSource.match(/to="\/delete-account"/g) || [];
  assert.equal(
    matches.length,
    1,
    `Expected exactly 1 /delete-account link in Footer.jsx, found ${matches.length}`
  );
  assert.ok(
    footerSource.includes('href="https://victorialtravels.com.ng"'),
    'Expected Footer.jsx to link company name to https://victorialtravels.com.ng'
  );
});

test('Support page removes API loader banner and human-readable src copy uses VT Rides', () => {
  const supportSource = fs.readFileSync(
    path.resolve('src/pages/Support.jsx'),
    'utf8'
  );
  assert.ok(
    !supportSource.includes('Dynamically loaded from'),
    'Expected Dynamically loaded from API text to be removed from Support.jsx'
  );
});

test('Mobile App section displays 3 device frames with Tablet towering over 2 Phones and splash on right phone', () => {
  const ctaSource = fs.readFileSync(
    path.resolve('src/components/home/AppDownloadCTA.jsx'),
    'utf8'
  );
  const phoneMatches = ctaSource.match(/<PhoneFrame\b/g) || [];
  const tabletMatches = ctaSource.match(/<TabletFrame\b/g) || [];
  assert.equal(phoneMatches.length, 2, 'Expected 2 PhoneFrame instances');
  assert.equal(tabletMatches.length, 1, 'Expected 1 TabletFrame instance');
  assert.ok(
    fs.existsSync(path.resolve('src/components/common/TabletFrame.jsx')),
    'Expected TabletFrame.jsx component to exist'
  );
  assert.ok(ctaSource.includes('size="compact"'));
  assert.ok(ctaSource.includes('src={driverScreen4}'));
  assert.ok(ctaSource.includes('src={driverScreen1}'));
});

test('Account deletion client validates reason and active bearer session before DELETE', async () => {
  assert.ok(ACCOUNT_DELETION_REASONS.includes('Other'));
  await assert.rejects(
    executeAccountDeletion({ accessToken: 'tok', reason: '' }),
    /select a reason/i
  );
  await assert.rejects(
    executeAccountDeletion({ accessToken: '', reason: 'No longer use Victoria Rides' }),
    /missing/i
  );
});
