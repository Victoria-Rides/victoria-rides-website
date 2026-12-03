import {
  ArrowRight,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  MapPin,
  Route,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ridersHeroImg from '../assets/pages/riders-hero.jpg';
import ridersLifestyleImg from '../assets/pages/riders-lifestyle.jpg';
import { RIDER_FEATURE_IMAGES } from '../data/featureImages';
import { RIDER_FEATURES } from '../data/platformFeatures';

export default function Riders({ vehicleCategories = [], onOpenDownload }) {
  return (
    <div className="bg-[#FBF9F8]">
      {/* Page Hero */}
      <section className="bg-slate-950 text-white py-14 sm:py-20 border-b border-[#019934]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#019934]/20 border border-[#33CC33]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
                <Smartphone className="h-3.5 w-3.5" />
                VT Rides • Passenger Experience
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Every city trip and parcel delivery, priced fairly upfront.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                From instant Daily Rides and 30-day Advance Reserve bookings to
                2-stop errands and mid-trip Early Drop-off — the VT Rides app
                puts complete clarity in your hands.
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

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-emerald-glow aspect-[4/3]">
                <img
                  src={ridersHeroImg}
                  alt="Passenger stepping toward an executive dark emerald VT Rides sedan on a sunny city avenue"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/15 px-4 py-2.5 text-xs">
                  <span className="font-bold text-white">
                    Verified Pickups • Upfront NGN Fares
                  </span>
                  <span className="rounded-full bg-[#33CC33]/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8CFA92]">
                    VT Rides
                  </span>
                </div>
              </div>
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

        {/* Lifestyle Feature Spotlight Banner */}
        <div className="mb-14 rounded-3xl bg-white border border-slate-200 shadow-soft-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-full">
              <div className="aspect-[16/9] lg:aspect-auto lg:h-full w-full overflow-hidden bg-slate-100">
                <img
                  src={ridersLifestyleImg}
                  alt="Smiling rider comfortably seated in the backseat of a VT Rides sedan checking trip status"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#019934]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#006B23]">
                Comfort &amp; Transparency
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Designed around calm, predictable city travel.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Follow live route updates on screen, message or call your Captain
                with one tap, and choose Cash, VT Rides Wallet, Debit Card, or
                Bank Transfer when you arrive.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs font-semibold text-slate-700">
                {[
                  'Live ETA & Turn-by-Turn Sync',
                  'Paystack Wallet Top-Ups',
                  '2-Stop Errand Routing',
                  '24/7 VT Rides Shield™ Access',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#019934] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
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
              Fund your VT Rides Wallet anytime inside the app through
              Paystack’s secure checkout WebView, link debit cards, or pay your
              captain via bank transfer or cash.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Cash', 'VT Rides Wallet', 'Debit Card (Paystack)', 'Bank Transfer'].map(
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
