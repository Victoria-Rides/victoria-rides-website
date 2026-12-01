# Victoria Rides Web Portal — Discovery Notes

Generated during Phase 1 (Autonomous Discovery) by inspecting the Rider App (`victoria_rides`), Driver App (`victoria_rides_driver`), internal architecture docs (`victoria_rides_notes`), and the live OpenAPI specification at `https://historical-irma-easyclickictltd-90ebad9c.koyeb.app/api-docs/json`.

---

## 1. Brand Identity & Design Tokens (Extracted from Rider App Logo & Theme)

- **Brand / Platform Name:** Victoria Rides (`VT Rides` short name)
- **Legal Operator:** Victoria Travels Bus Company Nigeria Limited (`https://victoriatravels.com.ng`)
- **Primary Colors (sampled from `victoria_rides/assets/icons/t-logo.png` & `lib/core/theme/app_theme.dart`):**
  - **Logo Deep Emerald (`T-mark`):** `#019934` / `#009A35`
  - **Logo Electric Green (`V-mark`):** `#33CC33`
  - **App Primary Forest Emerald:** `#006B23` (`primaryContainer`: `#05872F`)
  - **App Mint Accent:** `#8CFA92` (`primaryFixedDim`: `#70DD79`)
  - **Dark Pine & Slate Anchors:** `#002106` (`splashBackground`), `#020617` (`slate-950`)
  - **Warm Surfaces & Ink:** `#FBF9F8` (`surface`), `#FFFFFF` (`surfaceContainerLowest`), `#1B1C1C` (`onSurface`), `#F59E0B` (amber safety/highlight accent)

---

## 2. Mobile Ecosystem Capabilities (Rider & Driver Flutter Apps)

### Rider App (`victoria_rides`)
- **Service Tiers & Vehicle Categories:** Upfront selection across backend-configured categories fetched from `GET /api/v1/drivers/vehicle-categories`: `STANDARD` (VT Standard), `PREMIUM` (VT Premium), `VVIP` (Luxury executive), `BIKE` (VT Bike motorcycle transport), and `DELIVERY_SERVICE` (on-demand parcel & courier delivery).
- **Booking Modes:**
  - **Daily Ride:** Instant on-demand pickup with backend-enforced fare estimates (`POST /api/v1/rides/estimate`) prior to dispatch.
  - **Reserve Ride:** Advance scheduled pickups with date/time selection.
  - **Multi-Stopover Routing:** Up to **2 intermediate stopovers** added at request time with transparent per-stop wait-threshold pricing and step-by-step confirmation.
  - **Mid-Trip Early Drop-off:** Two-step negotiated early drop-off flow (`POST /api/v1/rides/{id}/early-dropoff` + `/confirm`) with real-time fare recalculation.
  - **Saved Places:** One-tap `Home`, `Work`, `Market`, `Office`, `Hospital`, `School`, `Church`, etc.
- **Cashless & Flexible Payments:**
  - Supports **Cash**, **Victoria Wallet**, **Card**, and **Bank Transfer**.
  - Wallet funding powered by **Paystack** (`FundWalletSheet` WebView + `pay_with_paystack`) with reference verification and bank withdrawal support.
- **Safety, Security & Crash Recovery:**
  - **Victoria Shield™:** 24/7 trip monitoring, live emergency contacts (`GET /api/v1/users/support/emergency`), customer care contacts (`GET /api/v1/users/support/customer-service`), driver rating & feedback, and active ride crash recovery (`GET /api/v1/rides/current`).
  - **Account Security:** TOTP Two-Factor Authentication (`2FA`) with recovery codes, Google Sign-In, Phone/Email OTP, and permanent self-service Account Deletion (`DELETE /api/v1/users/me` with mandatory reason & feedback audit).
  - **Crash Reporting:** Privacy-sanitized crash & navigation breadcrumb telemetry (`POST /api/v1/crash-reports`).

### Driver Partner App (`victoria_rides_driver`)
- **Verified Onboarding & 5-Document KYC Pipeline:**
  - Profile setup with on-device **Google ML Kit Face Detection** (`google_mlkit_face_detection`) verifying a single clear facial photo before upload.
  - Nigerian State & LGA residential address lookup (`/api/v1/locations/states`, `/lgas`).
  - Required document uploads (`POST /api/v1/drivers/kyc/documents`, JPEG/PNG/PDF up to 2MB): `DRIVER_LICENSE`, `IDENTITY_DOCUMENT` (NIN Slip), `PROOF_OF_ADDRESS`, `VEHICLE_REGISTRATION`, and `VEHICLE_INSURANCE`.
  - Multi-category vehicle registration with front & back vehicle photos (`POST /api/v1/drivers/me/vehicles`).
  - Signed Background Check Consent (`POST /api/v1/drivers/kyc/background-check/consent`) and live KYC review polling (`ApprovalPendingScreen`).
- **Live Dispatch & Trip Execution:**
  - Online/Offline toggle (`PATCH /api/v1/drivers/me/online-status`), background foreground-service GPS streaming (`ACCESS_BACKGROUND_LOCATION`), audible ride request modals, Socket.IO real-time communication, and stopover wait timers.
- **Earnings & Instant Payouts:**
  - Daily/weekly earnings breakdown (`GET /api/v1/drivers/wallet`, `/transactions`), Nigerian bank account linking & default payout selection (`POST /api/v1/drivers/wallet/bank-account`), and withdrawal requests (`POST /api/v1/drivers/wallet/withdraw`).

---

## 3. Third-Party SDKs, Location Stack & Map Attributions

- **Maps & Routing Engine:** `flutter_map`, **Mapbox Platform** (`navigation-preview-day-v4` raster tiles, Directions API v5, Geocoding API), **OpenStreetMap** (`© OpenStreetMap contributors` fallback layer), and **Geoapify** (Geocoding API fallback).
- **Offline-Synced Local Benue Gazetteer (`/api/v1/places/gazetteer`):** 2,025+ curated local addresses and landmarks across Makurdi, Gboko, Otukpo, Katsina-Ala, and Vandeikya, backed by:
  - **Victoria Rides Curated Gazetteer** (`project-owned`)
  - **GeoNames** (`CC-BY-4.0`) — `https://www.geonames.org/`
  - **Wikidata** (`CC0-1.0`) — `https://www.wikidata.org/`
  - **Overture Maps Foundation** (`CDLA-Permissive-2.0`, places theme — Meta, Microsoft, PinMeTo et al.; Foursquare-sourced records excluded)
- **Payments:** **Paystack** (`pay_with_paystack` + Checkout WebView).
- **Notifications & Identity:** **Firebase Core & Firebase Cloud Messaging (FCM)**, **Google Sign-In**, **SmartAuth** (OTP SMS autofill), **Google ML Kit Face Detection**, and **Socket.IO**.
- **OS Permissions Declared:**
  - Rider App: `INTERNET`, `POST_NOTIFICATIONS`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`.
  - Driver App: `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `ACCESS_BACKGROUND_LOCATION`, `POST_NOTIFICATIONS`, `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_LOCATION`, `WAKE_LOCK`, `USE_FULL_SCREEN_INTENT`, `VIBRATE`.

---

## 4. Backend OpenAPI Endpoints Discovered (`https://historical-irma-easyclickictltd-90ebad9c.koyeb.app`)

| Endpoint | Method | Auth | Purpose |
|---|---|---|---|
| `/api/v1/support` | `GET` | Public | Dynamic support email, primary & alt phone, WhatsApp, Makurdi physical address, hours, regional offices, emergency contacts (`ARMY 991`, `POLICE 911`). |
| `/api/v1/support/contact` | `GET` | Public | Live alias returning the same structured support directory payload. |
| `/api/v1/users/support/customer-service` | `GET` | Bearer | Authenticated customer service directory for in-app trips. |
| `/api/v1/users/support/emergency` | `GET` | Bearer | Authenticated emergency contacts for active rides. |
| `/api/v1/drivers/vehicle-categories` | `GET` | Public | Returns active service tiers (`STANDARD`, `PREMIUM`, `VVIP`, `BIKE`, `DELIVERY_SERVICE`). |
| `/api/v1/places/gazetteer/attribution` | `GET` | Public | Live licensing & open-data attribution metadata for Gazetteer sources. |
| `/api/v1/places/gazetteer/search` | `GET` | Public | Remote gazetteer autocomplete (`?q=...&lat=...&lng=...&limit=6`). |
| `/api/v1/crash-reports` | `POST` | Public/Opt | App crash & breadcrumb telemetry ingestion. |
| `/api/v1/users/me` | `DELETE` | Bearer | Permanent account deletion with reason & feedback audit trail. |
