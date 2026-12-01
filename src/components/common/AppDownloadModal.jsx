import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import tLogo from '../../assets/t-logo.png';
import StoreBadgeCTAs from './StoreBadgeCTAs';

/**
 * Modal presenting Google Play & Apple App Store pre-launch status and CTA badges
 * for either the Rider App (VT Rides) or Driver App (Victoria Rides Driver).
 */
export default function AppDownloadModal({ isOpen, onClose, initialApp = 'rider' }) {
  const [selectedStore, setSelectedStore] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setSelectedStore(null);
      return;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const isDriver = initialApp === 'driver';
  const appTitle = isDriver ? 'Victoria Rides Driver' : 'Victoria Rides (VT Rides)';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close download modal"
              className="absolute right-5 top-5 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="h-12 w-12 rounded-2xl bg-[#002106] p-2 flex items-center justify-center ring-2 ring-[#019934]/30">
                <img
                  src={tLogo}
                  alt="Victoria Rides logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#019934]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#006B23]">
                    <Sparkles className="h-3 w-3" />
                    {isDriver ? 'Driver Partner App' : 'Rider Mobile App'}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                    <Clock className="h-2.5 w-2.5" />
                    Coming Soon
                  </span>
                </div>
                <h3
                  id="download-modal-title"
                  className="text-xl font-extrabold text-slate-900 mt-1"
                >
                  Get {appTitle}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {isDriver
                ? 'Complete your 5-document KYC verification on mobile, register your Standard, Premium, VVIP, Bike, or Delivery vehicle, and withdraw earnings straight to any Nigerian bank.'
                : 'Request verified city rides in seconds, track your Captain live, add up to 2 stopovers, fund your Paystack wallet, and travel protected with Victoria Shield™.'}
            </p>

            {/* Official Store Badge Image CTAs */}
            <div className="mb-5 space-y-3">
              <StoreBadgeCTAs
                size="md"
                surface="light"
                onSelectStore={(storeId) => setSelectedStore(storeId)}
              />

              <div className="rounded-2xl border border-[#019934]/25 bg-[#019934]/5 p-3.5 text-xs text-slate-700 leading-relaxed">
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-[#006B23] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#002106]">
                      {selectedStore === 'google-play'
                        ? 'Google Play Store release is Coming Soon'
                        : selectedStore === 'app-store'
                          ? 'Apple App Store release is Coming Soon'
                          : 'Public Google Play & App Store rollout — Coming Soon'}
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Both <strong>VT Rides</strong> and <strong>Victoria Rides Driver</strong>{' '}
                      are completing final store review before public download opens.
                      Interested in early Captain onboarding or launch updates?{' '}
                      <Link
                        to="/support"
                        onClick={onClose}
                        className="inline-flex items-center gap-1 font-bold text-[#006B23] hover:underline"
                      >
                        Contact Support
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F3F3] p-4 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Smartphone className="h-4 w-4 text-[#019934]" />
                <span>Flutter Native Release Builds • Coming Soon to Android &amp; iOS</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-[#019934] shrink-0" />
                <span>2FA authenticator protection &amp; Paystack verified checkout</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 text-[#019934] shrink-0" />
                <span>Operated by Victoria Travels Bus Company Nigeria Limited</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
