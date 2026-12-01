import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bike,
  Briefcase,
  Car,
  CreditCard,
  MapPinned,
  Navigation,
  Package,
  Route,
  ScanFace,
  ShieldCheck,
  Timer,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { RIDER_FEATURE_IMAGES } from '../../data/featureImages';
import { DRIVER_FEATURES, RIDER_FEATURES } from '../../data/platformFeatures';

const RIDER_ICONS = {
  'upfront-fares': CreditCard,
  'multi-tier': Car,
  stopovers: Route,
  gazetteer: MapPinned,
  'wallet-paystack': Wallet,
  'shield-security': ShieldCheck,
};

const DRIVER_ICONS = {
  'verified-kyc': BadgeCheck,
  'smart-selfie': ScanFace,
  'multi-vehicle': Car,
  'live-dispatch': Navigation,
  'stop-timers': Timer,
  'instant-payouts': Wallet,
};

const CATEGORY_ICONS = {
  standard: Car,
  premium: Briefcase,
  vvip: Award,
  bike: Bike,
  delivery: Package,
};

export default function DualAppShowcase({ vehicleCategories = [], onOpenDownload }) {
  const [activeTab, setActiveTab] = useState('rider');
  const isRider = activeTab === 'rider';
  const features = isRider ? RIDER_FEATURES : DRIVER_FEATURES;
  const iconMap = isRider ? RIDER_ICONS : DRIVER_ICONS;

  return (
    <section className="py-20 sm:py-24 bg-[#FBF9F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#019934]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#006B23]">
              Dual Mobile Ecosystem
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Two purpose-built Flutter apps working in real time.
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Synchronized via Socket.IO dispatch, Paystack settlements, and
              versioned Benue Gazetteer intelligence so riders move effortlessly
              and captains earn fairly.
            </p>
          </div>

          {/* Interactive Switcher */}
          <div
            role="tablist"
            aria-label="Select ecosystem view"
            className="inline-flex rounded-2xl bg-[#EFEDED] p-1.5 self-start lg:self-auto border border-slate-200/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isRider}
              onClick={() => setActiveTab('rider')}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                isRider
                  ? 'bg-[#006B23] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Victoria Rider App
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isRider}
              onClick={() => setActiveTab('driver')}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                !isRider
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Victoria Driver App
            </button>
          </div>
        </div>

        {/* Live Vehicle Categories Strip */}
        {vehicleCategories.length > 0 && (
          <div className="mb-12 rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-soft-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#006B23]">
                  Live Platform Vehicle &amp; Courier Categories
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Synchronized directly with `/api/v1/drivers/vehicle-categories`
                </p>
              </div>
              <Link
                to={isRider ? '/riders' : '/drivers'}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#006B23] hover:underline"
              >
                Explore {isRider ? 'Rider' : 'Driver'} deep-dive
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {vehicleCategories.map((cat) => {
                const Icon =
                  CATEGORY_ICONS[(cat.icon || '').toLowerCase()] || Car;
                return (
                  <div
                    key={cat.id}
                    className="rounded-2xl bg-[#FBF9F8] p-4 border border-slate-200/70 hover:border-[#019934]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#019934]/10 text-[#006B23]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-extrabold text-sm text-slate-900">
                        {cat.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Feature Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feat) => {
              const Icon = iconMap[feat.id] || ShieldCheck;
              const media = isRider ? RIDER_FEATURE_IMAGES[feat.id] : null;
              return (
                <div
                  key={feat.id}
                  className="group flex flex-col rounded-3xl bg-white p-7 border border-slate-200/80 shadow-soft-card hover:border-[#019934]/40 transition-all"
                >
                  {/* Card Top */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                          isRider
                            ? 'bg-[#019934]/10 text-[#006B23] group-hover:bg-[#006B23] group-hover:text-white'
                            : 'bg-slate-900 text-[#8CFA92] group-hover:bg-[#019934] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                        {feat.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {feat.title}
                    </h3>
                  </div>

                  {/* Custom Image between Top & Bottom */}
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

                  {/* Card Bottom */}
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Switcher CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-white p-6 border border-slate-200">
          <div>
            <p className="text-base font-extrabold text-slate-900">
              {isRider
                ? 'Ready for smoother rides across Nigeria?'
                : 'Ready to drive and earn on your own schedule?'}
            </p>
            <p className="text-sm text-slate-600">
              {isRider
                ? 'See all Rider capabilities or download VT Rides now.'
                : 'Review our 5-document KYC checklist and Captain payout schedule.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to={isRider ? '/riders' : '/drivers'}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Learn More
            </Link>
            <button
              type="button"
              onClick={() => onOpenDownload(activeTab)}
              className="rounded-xl bg-[#006B23] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#019934] transition-colors"
            >
              {isRider ? 'Get Rider App' : 'Get Driver App'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
