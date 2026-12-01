import {
  ArrowRight,
  Bookmark,
  CalendarClock,
  CreditCard,
  MapPin,
  Route,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { RIDER_FEATURE_IMAGES } from '../data/featureImages';
import { RIDER_FEATURES } from '../data/platformFeatures';

export default function Riders({ vehicleCategories = [], onOpenDownload }) {
  return (
    <div className="bg-[#FBF9F8]">
      {/* Page Hero */}
      <section className="bg-slate-950 text-white py-16 sm:py-24 border-b border-[#019934]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#019934]/20 border border-[#33CC33]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
              <Smartphone className="h-3.5 w-3.5" />
              VT Rides • Passenger Experience
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Every city trip and parcel delivery, priced fairly upfront.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              From instant Daily Rides and 30-day Advance Reserve bookings to
              2-stop errands and mid-trip Early Drop-off — the Victoria Rides
              Rider app puts complete clarity in your hands.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenDownload('rider')}
                className="rounded-2xl bg-[#019934] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#33CC33] hover:text-[#002106] transition-colors"
              >
                Get the Rider App
              </button>
              <Link
                to="/legal/rider-terms"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                Rider Terms of Use
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Booking Modes */}
      <section className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="rounded-3xl bg-white p-7 border border-slate-200 shadow-soft-card">
            <div className="h-11 w-11 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-5">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
              Daily Ride (Instant Pickup)
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Auto-detect your pickup using GPS and our 2,025+ place Benue
              Gazetteer. Compare categories with backend-locked fares before
              dispatching a vetted Captain.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 border border-slate-200 shadow-soft-card">
            <div className="h-11 w-11 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-5">
              <CalendarClock className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
              Reserve Ahead
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Catching an early flight, appointment, or inter-city terminal
              transfer? Lock in a future date and time window up to 30 days in
              advance.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 border border-slate-200 shadow-soft-card">
            <div className="h-11 w-11 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-5">
              <Bookmark className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
              1-Tap Saved Places
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pin Home, Work, Office, Market, Hospital, School, or Church right
              on your dashboard to launch fare estimation and vehicle selection
              with one tap.
            </p>
          </div>
        </div>

        {/* All Implemented Rider Features */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
          Built around real-world Nigerian travel
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RIDER_FEATURES.map((f) => {
            const media = RIDER_FEATURE_IMAGES[f.id];
            return (
              <div
                key={f.id}
                className="group flex flex-col rounded-3xl bg-white p-7 border border-slate-200 shadow-soft-card hover:border-[#019934]/40 transition-all"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#019934]/10 px-3 py-1 text-[11px] font-bold text-[#006B23] mb-3">
                    {f.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {f.title}
                  </h3>
                </div>

                {media && (
                  <div className="my-4 overflow-hidden rounded-2xl border border-slate-200/70 bg-[#F5F7F5] aspect-[16/9]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <p className="text-sm text-slate-600 leading-relaxed mt-1">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Payment Methods & Stopover Callout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white p-8 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="h-6 w-6 text-[#019934]" />
              <h3 className="text-xl font-extrabold text-slate-900">
                Pay with Cash, Wallet, Card, or Transfer
              </h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Fund your Victoria Wallet anytime inside the app through
              Paystack’s secure checkout WebView, link debit cards, or pay your
              captain via bank transfer or cash.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Cash', 'Victoria Wallet', 'Debit Card (Paystack)', 'Bank Transfer'].map(
                (m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBF9F8] border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700"
                  >
                    <CreditCard className="h-3.5 w-3.5 text-[#019934]" />
                    {m}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="rounded-3xl bg-[#002106] text-white p-8">
            <div className="flex items-center gap-3 mb-4">
              <Route className="h-6 w-6 text-[#33CC33]" />
              <h3 className="text-xl font-extrabold">
                Stopovers, Early Drop-Off &amp; Crash Recovery
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Every edge case is handled gracefully: add up to 2 stopovers
              upfront, adjust mid-ride with two-step Early Drop-Off confirmation,
              and automatically resume active trip or payment screens even if
              your phone restarts.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-[#8CFA92]">
              <ShieldCheck className="h-4 w-4" />
              <span>Supported Categories: {vehicleCategories.map((c) => c.name).join(' • ')}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
