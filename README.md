# Victoria Rides Web Portal

Informational, promotional, and Store/NDPR/GDPR compliance web portal for **Victoria Rides** (`VT Rides` & `Victoria Rides Driver`), operated by Victoria Travels Bus Company Nigeria Limited.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Key Routes

- `/` — Home portal with 5-slide `HeroCrossfade`, interactive Rider vs. Driver feature showcase, How It Works, and Victoria Shield™ highlights.
- `/riders` — Deep dive into Daily Rides, Reserve scheduling, 2-stopover routing, Early Drop-Off, Benue Gazetteer, and Paystack Wallet.
- `/drivers` — Driver Partner Portal covering the 5-document KYC checklist, ML Kit photo checks, vehicle categories, and Nigerian bank payouts.
- `/safety` — Victoria Shield™ safety architecture, 2FA TOTP security, self-service account deletion, and live emergency hotlines.
- `/support` — Live backend-connected contact directory (`GET /api/v1/support`), searchable categorized FAQ accordion, and support ticket dispatcher.
- `/legal` & `/legal/:slug` — Complete 10-policy compliance hub (supports `?embed=true` for clean mobile Flutter WebView rendering).
