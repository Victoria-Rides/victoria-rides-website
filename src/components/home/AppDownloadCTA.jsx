import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhoneFrame from '../common/PhoneFrame';
import TabletFrame from '../common/TabletFrame';
import StoreBadgeCTAs from '../common/StoreBadgeCTAs';
import driverScreen1 from '../../../assets/images/driver-1.jpeg';
import driverScreen4 from '../../../assets/images/driver 4.jpeg';
import riderScreen2 from '../../../assets/images/rider-2.jpeg';

export default function AppDownloadCTA({ onOpenDownload }) {
  return (
    <section
      id="mobile-apps"
      className="py-20 sm:py-24 bg-[#FBF9F8] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] bg-gradient-to-br from-[#00591D] via-[#003C13] to-[#002106] p-7 sm:p-12 lg:p-14 text-white shadow-emerald-glow relative overflow-hidden border border-[#33CC33]/20">
          {/* Subtle Ambient Radial Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#33CC33]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-[#8CFA92]/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Play Store & App Store Launch Narrative + CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 border border-[#8CFA92]/30 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
                <Smartphone className="h-3.5 w-3.5" />
                <span>Google Play &amp; App Store</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#8CFA92] px-2 py-0.5 text-[10px] font-black text-[#002106]">
                  <Clock className="h-2.5 w-2.5" />
                  Coming Soon
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.12]">
                Get VT Rides on{' '}
                <span className="text-[#8CFA92]">Google Play</span> &amp; the App Store.
              </h2>

              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                Both of our native mobile applications — <strong>VT Rides</strong> for
                passengers and <strong>VT Rides Driver</strong> for verified
                Captains — are completing final pre-launch store verification for
                Android and iOS. Once live on the <strong>Google Play Store</strong> and{' '}
                <strong>Apple App Store</strong>, riders and fleet partners can install
                directly with one tap, receive automatic security &amp; pricing-engine
                updates, and sync across Makurdi and partner Nigerian cities without
                third-party sideloading.
              </p>

              {/* Play Store & App Store Benefits / Status Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-black/25 border border-white/15 p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-[#8CFA92]">
                      Google Play Store
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white">
                      Coming Soon
                    </span>
                  </div>
                  <p className="text-xs text-emerald-50/85 leading-relaxed">
                    Official Android listings verified under Victoria Travels Bus
                    Company Nigeria Limited with Paystack wallet &amp; Play Protect
                    compliance.
                  </p>
                </div>

                <div className="rounded-2xl bg-black/25 border border-white/15 p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-[#8CFA92]">
                      Apple App Store
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white">
                      Coming Soon
                    </span>
                  </div>
                  <p className="text-xs text-emerald-50/85 leading-relaxed">
                    Native iOS builds optimized for live Captain GPS tracking, multi-stop
                    booking, and hardware 2FA security.
                  </p>
                </div>
              </div>

              {/* Official Store Badge Image CTAs */}
              <div className="space-y-3 pt-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100/80 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8CFA92]" />
                  <span>Select a store preview for release &amp; onboarding details</span>
                </p>
                <StoreBadgeCTAs
                  size="lg"
                  surface="dark"
                  onSelectStore={() => onOpenDownload('rider')}
                />
              </div>

              {/* Quick Modal Triggers & Support Route */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDownload('rider')}
                  className="rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#002106] hover:bg-[#8CFA92] transition-colors"
                >
                  Rider App Details
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDownload('driver')}
                  className="rounded-xl bg-[#002106] border border-white/25 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-slate-900 transition-colors"
                >
                  Driver Onboarding Info
                </button>
                <Link
                  to="/support"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-bold text-white hover:text-[#8CFA92] transition-colors"
                >
                  Visit Support Hub
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Three-Device Showcase (2 Phones + Driver Splash Tablet) */}
            <div className="lg:col-span-7 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[#33CC33]/25 blur-3xl"
              />

              {/* Three-Device Visual Stage */}
              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-end justify-center gap-6 sm:gap-0 pt-4 pb-2">
                {/* Towering Tablet Centerpiece (stacked above phones on mobile, centered between phones on sm+) */}
                <div className="order-1 sm:order-2 relative z-10 sm:-translate-y-4 transition-transform duration-300 hover:z-30 hover:scale-[1.02]">
                  <TabletFrame
                    src={driverScreen4}
                    alt="VT Rides Driver dashboard screen showcased on a tablet frame"
                    onClick={() => onOpenDownload('driver')}
                  />
                </div>

                {/* Smaller Flanking Android Phones (side-by-side below on <sm, flanking tablet on sm+) */}
                <div className="order-2 sm:order-1 flex items-end justify-center gap-4 sm:contents">
                  <div className="sm:order-1 relative z-20 sm:-mr-9 lg:-mr-11 sm:-rotate-3 sm:translate-y-4 transition-transform duration-300 hover:rotate-0 hover:z-30">
                    <PhoneFrame
                      size="compact"
                      src={riderScreen2}
                      alt="VT Rides Rider mobile app screen showing live driver arrival and full trip tracking in Makurdi"
                      screenBg="bg-slate-900"
                      onClick={() => onOpenDownload('rider')}
                    />
                  </div>

                  <div className="sm:order-3 relative z-20 sm:-ml-9 lg:-ml-11 sm:rotate-3 sm:translate-y-4 transition-transform duration-300 hover:rotate-0 hover:z-30">
                    <PhoneFrame
                      size="compact"
                      src={driverScreen1}
                      alt="VT Rides Driver mobile app splash screen"
                      screenBg="bg-[#002106]"
                      onClick={() => onOpenDownload('driver')}
                    />
                  </div>
                </div>
              </div>

              {/* Three Device Highlights */}
              <div className="relative z-10 mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-black/25 border border-white/10 px-3.5 py-3">
                  <span className="inline-block rounded-full bg-white/15 border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8CFA92]">
                    VT Rides · Rider
                  </span>
                  <h3 className="mt-1.5 text-xs sm:text-sm font-extrabold text-white">
                    Live Driver Arrival
                  </h3>
                  <p className="mt-0.5 text-[11px] text-emerald-100/80 leading-snug">
                    Upfront Naira fares, live tracking &amp; VT Rides Shield™.
                  </p>
                </div>

                <div className="rounded-2xl bg-black/25 border border-white/10 px-3.5 py-3">
                  <span className="inline-block rounded-full bg-white/15 border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8CFA92]">
                    Tablet · Driver App
                  </span>
                  <h3 className="mt-1.5 text-xs sm:text-sm font-extrabold text-white">
                    Captain Dashboard
                  </h3>
                  <p className="mt-0.5 text-[11px] text-emerald-100/80 leading-snug">
                    One-tap Go Online dispatch, live Makurdi map &amp; earnings tracker.
                  </p>
                </div>

                <div className="rounded-2xl bg-black/25 border border-white/10 px-3.5 py-3">
                  <span className="inline-block rounded-full bg-white/15 border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8CFA92]">
                    VT Rides · Driver
                  </span>
                  <h3 className="mt-1.5 text-xs sm:text-sm font-extrabold text-white">
                    Driver App Splash
                  </h3>
                  <p className="mt-0.5 text-[11px] text-emerald-100/80 leading-snug">
                    5-document KYC onboarding, dispatch alerts &amp; direct payouts.
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-5 flex items-center justify-center gap-2 text-xs text-emerald-100/80">
                <ShieldCheck className="h-4 w-4 text-[#8CFA92] shrink-0" />
                <span>Actual in-development mobile screens · Public store launch arriving soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
