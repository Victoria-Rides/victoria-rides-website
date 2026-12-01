import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Car, HelpCircle, Scale, ShieldCheck, Smartphone, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import tLogo from '../../assets/t-logo.png';

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'For Riders', to: '/riders', icon: Smartphone },
  { label: 'Drive & Earn', to: '/drivers', icon: Car },
  { label: 'Safety & Victoria Shield™', to: '/safety', icon: ShieldCheck },
  { label: 'Support & Contact', to: '/support', icon: HelpCircle },
  { label: 'Legal Center', to: '/legal', icon: Scale },
];

export default function MobileMenu({ isOpen, onClose, onOpenDownload }) {
  const { pathname } = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-white shadow-2xl flex flex-col border-l border-slate-200"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
                <img src={tLogo} alt="Victoria Rides" className="h-9 w-9 object-contain" />
                <div>
                  <span className="block font-extrabold text-slate-900 leading-none">
                    Victoria Rides
                  </span>
                  <span className="text-[11px] font-semibold text-[#006B23]">
                    by Victoria Travels
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
              {MOBILE_LINKS.map((item) => {
                const active =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.to);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#019934]/10 text-[#006B23]'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {Icon && (
                        <Icon
                          className={`h-4 w-4 ${
                            active ? 'text-[#019934]' : 'text-slate-400'
                          }`}
                        />
                      )}
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-100 space-y-2.5 bg-[#FBF9F8]">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDownload('rider');
                }}
                className="w-full rounded-xl bg-[#006B23] px-4 py-3 text-sm font-bold text-white hover:bg-[#019934] transition-colors"
              >
                Get the Rider App
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDownload('driver');
                }}
                className="w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
              >
                Drive &amp; Earn App
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
